'use client'

import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import useSWR from 'swr'
import {
  addCartItem,
  CART_STORAGE_KEY,
  CART_SWR_KEY,
  parseStoredCart,
  removeCartItem,
  setCartItemQuantity,
  type CartItem,
} from '@/lib/cart'
import type { ColorId } from '@/lib/colors'

type AddItemInput = {
  productId: string
  colorId: ColorId
  quantity: number
  maxQuantity: number
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  addItem: (input: AddItemInput) => void
  updateQuantity: (lineKey: string, quantity: number, maxQuantity: number) => void
  removeItem: (lineKey: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY))
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { data, mutate } = useSWR<CartItem[]>(CART_SWR_KEY, readStoredCart, {
    fallbackData: [],
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  })
  const items = useMemo(() => data ?? [], [data])

  const commit = useCallback(
    (update: (current: CartItem[]) => CartItem[]) => {
      void mutate(
        (current) => {
          const next = update(current ?? [])
          window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next))
          return next
        },
        { revalidate: false },
      )
    },
    [mutate],
  )

  const addItem = useCallback(
    (input: AddItemInput) => commit((current) => addCartItem(current, input)),
    [commit],
  )

  const updateQuantity = useCallback(
    (lineKey: string, quantity: number, maxQuantity: number) =>
      commit((current) => setCartItemQuantity(current, lineKey, quantity, maxQuantity)),
    [commit],
  )

  const removeItem = useCallback(
    (lineKey: string) => commit((current) => removeCartItem(current, lineKey)),
    [commit],
  )

  const clearCart = useCallback(() => commit(() => []), [commit])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, addItem, updateQuantity, removeItem, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
