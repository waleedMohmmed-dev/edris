import type { User } from '@supabase/supabase-js'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export const ADMIN_LOGIN_PATH = '/admin/login'
export const ADMIN_HOME_PATH = '/admin'

export type ServerSupabaseClient = Awaited<ReturnType<typeof createClient>>

export const getCurrentUser = cache(async (): Promise<User | null> => {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  return error ? null : data.user
})

export async function isAdminUserId(supabase: ServerSupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await supabase.from('admins').select('user_id').eq('user_id', userId).maybeSingle()
  if (error) {
    console.error('[admin] Admin membership check failed:', error.message)
    return false
  }
  return data !== null
}

export const getAdminUser = cache(async (): Promise<User | null> => {
  const user = await getCurrentUser()
  if (!user) return null

  const supabase = await createClient()
  return (await isAdminUserId(supabase, user.id)) ? user : null
})

export async function requireAdmin(): Promise<User> {
  const admin = await getAdminUser()
  if (!admin) redirect(ADMIN_LOGIN_PATH)
  return admin
}
