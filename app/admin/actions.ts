'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import {
  ADMIN_HOME_PATH,
  ADMIN_LOGIN_PATH,
  isAdminUserId,
  requireAdmin,
  type ServerSupabaseClient,
} from '@/lib/admin/auth'
import {
  getValidationErrorForImage,
  PRODUCT_IMAGE_TYPES,
  parseProductForm,
  readImageFile,
  type ProductFieldErrors,
} from '@/lib/admin/product-validation'
import { createClient } from '@/lib/supabase/server'

export type ActionState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  fieldErrors?: ProductFieldErrors
}

type UploadResult = { ok: true; url: string } | { ok: false; message: string }

const PRODUCT_TABLE = 'data'
const PRODUCT_IMAGE_BUCKET = 'products'
const PUBLIC_IMAGE_PATH_MARKER = `/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/`
const INVALID_CREDENTIALS_MESSAGE = 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
const UNAUTHORIZED_MESSAGE = 'هذا الحساب غير مخول بالوصول إلى لوحة الإدارة.'
const SAVE_ERROR_MESSAGE = 'تعذّر حفظ المنتج. حاول مرة أخرى.'
const DELETE_ERROR_MESSAGE = 'تعذّر حذف المنتج. حاول مرة أخرى.'
const NOT_FOUND_MESSAGE = 'لم يعد هذا المنتج موجودًا.'
const IMAGE_UPLOAD_ERROR_MESSAGE = 'تعذّر رفع الصورة. حاول مرة أخرى.'

export async function signInAdmin(_previousState: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  if (!email || !password) {
    return { status: 'error', message: 'أدخل البريد الإلكتروني وكلمة المرور.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error || !data.user) {
    if (error?.code === 'email_not_confirmed') {
      return { status: 'error', message: 'لم يتم تأكيد هذا البريد الإلكتروني بعد.' }
    }
    if (error?.status === 429) {
      return { status: 'error', message: 'محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.' }
    }
    if (error && error.code !== 'invalid_credentials') {
      console.error('[admin] Sign-in failed:', error.code, error.message)
    }
    return { status: 'error', message: INVALID_CREDENTIALS_MESSAGE }
  }

  if (!(await isAdminUserId(supabase, data.user.id))) {
    await supabase.auth.signOut()
    return { status: 'error', message: UNAUTHORIZED_MESSAGE }
  }

  redirect(ADMIN_HOME_PATH)
}

export async function signOutAdmin(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect(ADMIN_LOGIN_PATH)
}

export async function createProduct(_previousState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin()

  const { values, errors } = parseProductForm(formData)
  const imageFile = readImageFile(formData)
  const imageError = getValidationErrorForImage(imageFile)
  if (imageError) errors.image = imageError
  if (Object.keys(errors).length > 0) return { status: 'error', fieldErrors: errors }

  const supabase = await createClient()
  let imageUrl: string | null = null
  if (imageFile) {
    const upload = await uploadProductImage(supabase, imageFile)
    if (!upload.ok) return { status: 'error', message: upload.message }
    imageUrl = upload.url
  }

  const { error } = await supabase.from(PRODUCT_TABLE).insert({ ...values, image_url: imageUrl })
  if (error) {
    console.error('[admin] Product insert failed:', error.message)
    if (imageUrl) await removeProductImage(supabase, imageUrl)
    return { status: 'error', message: SAVE_ERROR_MESSAGE }
  }

  refreshStorefront()
  return { status: 'success' }
}

export async function updateProduct(_previousState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin()

  const id = parseProductId(formData.get('id'))
  if (id === null) return { status: 'error', message: NOT_FOUND_MESSAGE }

  const { values, errors } = parseProductForm(formData)
  const imageFile = readImageFile(formData)
  const imageError = getValidationErrorForImage(imageFile)
  if (imageError) errors.image = imageError
  if (Object.keys(errors).length > 0) return { status: 'error', fieldErrors: errors }

  const supabase = await createClient()
  const { data: existing, error: readError } = await supabase
    .from(PRODUCT_TABLE)
    .select('image_url')
    .eq('id', id)
    .maybeSingle()
  if (readError) {
    console.error('[admin] Product read before update failed:', readError.message)
    return { status: 'error', message: SAVE_ERROR_MESSAGE }
  }
  if (!existing) return { status: 'error', message: NOT_FOUND_MESSAGE }

  let imageUrl = existing.image_url
  let uploadedUrl: string | null = null
  if (imageFile) {
    const upload = await uploadProductImage(supabase, imageFile)
    if (!upload.ok) return { status: 'error', message: upload.message }
    uploadedUrl = upload.url
    imageUrl = upload.url
  }

  const { error } = await supabase.from(PRODUCT_TABLE).update({ ...values, image_url: imageUrl }).eq('id', id)
  if (error) {
    console.error('[admin] Product update failed:', error.message)
    if (uploadedUrl) await removeProductImage(supabase, uploadedUrl)
    return { status: 'error', message: SAVE_ERROR_MESSAGE }
  }

  if (uploadedUrl && existing.image_url && existing.image_url !== uploadedUrl) {
    await removeProductImage(supabase, existing.image_url)
  }

  refreshStorefront()
  return { status: 'success' }
}

export async function deleteProduct(_previousState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin()

  const id = parseProductId(formData.get('id'))
  if (id === null) return { status: 'error', message: NOT_FOUND_MESSAGE }

  const supabase = await createClient()
  const { data: existing, error: readError } = await supabase
    .from(PRODUCT_TABLE)
    .select('image_url')
    .eq('id', id)
    .maybeSingle()
  if (readError) {
    console.error('[admin] Product read before delete failed:', readError.message)
    return { status: 'error', message: DELETE_ERROR_MESSAGE }
  }
  if (!existing) return { status: 'error', message: NOT_FOUND_MESSAGE }

  const { error, count } = await supabase.from(PRODUCT_TABLE).delete({ count: 'exact' }).eq('id', id)
  if (error || count === 0) {
    console.error('[admin] Product delete failed:', error?.message ?? 'no rows deleted')
    return { status: 'error', message: DELETE_ERROR_MESSAGE }
  }

  if (existing.image_url) await removeProductImage(supabase, existing.image_url)

  refreshStorefront()
  return { status: 'success' }
}

function parseProductId(value: FormDataEntryValue | null): number | null {
  const id = Number(value)
  return Number.isInteger(id) && id > 0 ? id : null
}

async function uploadProductImage(supabase: ServerSupabaseClient, file: File): Promise<UploadResult> {
  const extension = PRODUCT_IMAGE_TYPES[file.type]
  const path = `${crypto.randomUUID()}.${extension}`
  const storage = supabase.storage.from(PRODUCT_IMAGE_BUCKET)

  const { error } = await storage.upload(path, file, { contentType: file.type, cacheControl: '3600' })
  if (error) {
    console.error('[admin] Image upload failed:', error.message)
    return { ok: false, message: IMAGE_UPLOAD_ERROR_MESSAGE }
  }

  return { ok: true, url: storage.getPublicUrl(path).data.publicUrl }
}

async function removeProductImage(supabase: ServerSupabaseClient, imageUrl: string): Promise<void> {
  const markerIndex = imageUrl.indexOf(PUBLIC_IMAGE_PATH_MARKER)
  if (markerIndex === -1) return

  const path = decodeURIComponent(imageUrl.slice(markerIndex + PUBLIC_IMAGE_PATH_MARKER.length))
  const { error } = await supabase.storage.from(PRODUCT_IMAGE_BUCKET).remove([path])
  if (error) console.error('[admin] Old image removal failed:', error.message)
}

function refreshStorefront(): void {
  revalidatePath(ADMIN_HOME_PATH)
  revalidatePath('/', 'layout')
}
