import Link from 'next/link'
import { redirect } from 'next/navigation'
import { signOutAdmin } from '@/app/admin/actions'
import { AdminLoginForm } from '@/components/admin/admin-login-form'
import { SiteLogo } from '@/components/site-logo'
import { ADMIN_HOME_PATH, getAdminUser, getCurrentUser } from '@/lib/admin/auth'

export default async function AdminLoginPage() {
  const admin = await getAdminUser()
  if (admin) redirect(ADMIN_HOME_PATH)

  const signedInUser = await getCurrentUser()

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <section
        aria-labelledby="admin-login-title"
        className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <SiteLogo />
          <div className="space-y-2">
            <h1 id="admin-login-title" className="text-2xl font-bold text-foreground">
              تسجيل دخول الإدارة
            </h1>
            <p className="text-sm text-muted-foreground">هذه الصفحة مخصصة لمديري متجر إدريس للمفروشات فقط.</p>
          </div>
        </div>

        {signedInUser ? (
          <div role="alert" className="space-y-4 rounded-xl border border-border bg-muted p-4 text-center">
            <p className="text-sm font-bold text-foreground">هذا الحساب غير مخول بالوصول إلى لوحة الإدارة.</p>
            <form action={signOutAdmin}>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-sm font-bold text-foreground transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                تسجيل الخروج
              </button>
            </form>
          </div>
        ) : (
          <AdminLoginForm />
        )}

        <Link
          href="/"
          className="block rounded-lg text-center text-sm font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          العودة إلى المتجر
        </Link>
      </section>
    </div>
  )
}
