import { createContext, useEffect, useState, type ReactNode } from 'react'
import { meals } from '../data/meals'
import type { CartItem } from '../types'

const KEY = 'olive-oat-cart'
const MAX = 99

// Only ids and quantities are stored, so prices always come from meals.ts
function load(): CartItem[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(data)) return []
    return meals.flatMap((meal) => {
      const saved = data.find((d) => d?.id === meal.id)
      const q: unknown = saved?.quantity
      return meal.available && typeof q === 'number' && Number.isInteger(q) && q > 0
        ? [{ meal, quantity: Math.min(q, MAX) }] : []
    })
  } catch {
    return []
  }
}

function useCartState() {
  const [cartItems, setItems] = useState<CartItem[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cartItems.map((i) => ({ id: i.meal.id, quantity: i.quantity }))))
    } catch { /* storage blocked: the cart still works in memory */ }
  }, [cartItems])

  const change = (id: number, next: (q: number) => number) =>
    setItems((items) => items.map((i) => i.meal.id === id
      ? { ...i, quantity: Math.min(MAX, Math.max(1, next(i.quantity))) } : i))

  return {
    cartItems,
    totalItems: cartItems.reduce((n, i) => n + i.quantity, 0),
    subtotal: cartItems.reduce((n, i) => n + i.quantity * i.meal.price, 0),
    addToCart(id: number, quantity = 1) {
      const meal = meals.find((m) => m.id === id)
      if (!meal?.available || quantity < 1) return
      setItems((items) => items.some((i) => i.meal.id === id)
        ? items.map((i) => i.meal.id === id ? { ...i, quantity: Math.min(MAX, i.quantity + quantity) } : i)
        : [...items, { meal, quantity: Math.min(MAX, quantity) }])
    },
    removeFromCart: (id: number) => setItems((items) => items.filter((i) => i.meal.id !== id)),
    increaseQuantity: (id: number) => change(id, (q) => q + 1),
    decreaseQuantity: (id: number) => change(id, (q) => q - 1),
    updateQuantity: (id: number, quantity: number) => change(id, () => Math.trunc(quantity) || 1),
    clearCart: () => setItems([]),
  }
}

export const CartContext = createContext<ReturnType<typeof useCartState> | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  return <CartContext.Provider value={useCartState()}>{children}</CartContext.Provider>
}
