'use client'

import { useEffect, useState } from 'react'
import {
  fetchClientCatalog,
  getCatalogVersion,
  isCatalogCacheExpired,
  readCatalogCache,
  writeCatalogCache,
} from '@/lib/catalog-client'
import type { Product } from '@/lib/types'

export function useCatalogProducts(initialProducts: readonly Product[], initialVersion: string): Product[] {
  const [products, setProducts] = useState<Product[]>(() => [...initialProducts])

  useEffect(() => {
    let active = true

    async function syncCatalog() {
      const cached = readCatalogCache()
      const now = Date.now()
      const cacheValid = cached !== null && !isCatalogCacheExpired(cached, now)

      // Seed localStorage from fresh SSR data on first visit so repeat visits have a valid baseline.
      if (!cached && initialVersion) {
        writeCatalogCache({ version: initialVersion, savedAt: now, products: [...initialProducts] })
      } else if (cacheValid && cached.version !== initialVersion) {
        // If localStorage already has a newer version than stale ISR HTML, show it immediately.
        setProducts(cached.products)
      }

      try {
        const remoteVersion = await getCatalogVersion()
        if (!active) return

        const currentVersion = cacheValid ? cached.version : initialVersion
        const needsFullFetch = !cacheValid || remoteVersion !== currentVersion

        if (!needsFullFetch) return

        const freshProducts = await fetchClientCatalog()
        if (!active) return

        writeCatalogCache({ version: remoteVersion, savedAt: Date.now(), products: freshProducts })
        setProducts(freshProducts)
      } catch {
        // Preserve cached/SSR catalog silently when offline or when network fails.
      }
    }

    void syncCatalog()
    return () => {
      active = false
    }
  }, [initialProducts, initialVersion])

  return products
}
