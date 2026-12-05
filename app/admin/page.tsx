import { AdminShell } from '@/components/admin/admin-shell'
import { DashboardStats } from '@/components/admin/dashboard-stats'
import { ProductManager } from '@/components/admin/product-manager'
import { requireAdmin } from '@/lib/admin/auth'
import { fetchAdminProducts } from '@/lib/admin/products'

export default async function AdminDashboardPage() {
  const user = await requireAdmin()
  const { products, loadFailed } = await fetchAdminProducts()

  return (
    <AdminShell email={user.email ?? ''}>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">لوحة الإدارة</h1>
        <p className="text-muted-foreground">إدارة منتجات متجر إدريس للمفروشات.</p>
      </div>
      {!loadFailed && (
        <DashboardStats
          totalProducts={products.length}
          discountedProducts={products.filter((product) => product.discount > 0).length}
        />
      )}
      <ProductManager products={products} loadFailed={loadFailed} />
    </AdminShell>
  )
}
