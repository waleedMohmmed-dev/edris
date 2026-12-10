import { LogOut } from 'lucide-react'
import Link from 'next/link'
import { signOutAdmin } from '@/app/admin/actions'
import { SiteLogo } from '@/components/site-logo'

type AdminShellProps = {
  email: string
  children: React.ReactNode
}

export function AdminShell({ email, children }: AdminShellProps) {
  return (
    <div className="min-h-screen overflow-x-clip bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <SiteLogo />
            <div className="hidden min-w-0 sm:block">
              <p className="text-sm font-bold text-foreground">لوحة الإدارة</p>
              <p dir="ltr" className="truncate text-xs text-muted-foreground">
                {email}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/"
              className="rounded-full px-2.5 py-2 text-xs font-bold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3 sm:text-sm"
            >
              عرض المتجر
            </Link>
            <form action={signOutAdmin}>
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-bold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
              >
                <LogOut aria-hidden="true" className="size-4" />
                تسجيل الخروج
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">{children}</div>
    </div>
  )
}
