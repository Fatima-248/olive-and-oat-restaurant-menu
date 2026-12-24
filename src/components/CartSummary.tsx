import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { money, type Order } from '../types'
import { useToast } from './Toast'

export function CartSummary() {
  const { cartItems, totalItems, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const toast = useToast()
  const submitted = useRef(false)

  function submit() {
    if (submitted.current || cartItems.length === 0) return
    submitted.current = true
    const order: Order = {
      number: `OO-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase()}`,
      date: new Date().toISOString(),
      lines: cartItems.map(({ meal, quantity }) => ({ name: meal.name, price: meal.price, quantity })),
      total: subtotal,
    }
    try {
      sessionStorage.setItem('olive-oat-order', JSON.stringify(order))
    } catch { /* the order is still passed through router state */ }
    navigate('/confirmation', { state: order })
    clearCart()
    toast('Order submitted successfully!')
  }

  return (
    <aside aria-labelledby="summary" className="h-fit rounded-xl border-t-8 border-mustard bg-white p-5 lg:sticky lg:top-24">
      <h2 id="summary" className="text-2xl">Review your order</h2>
      <dl className="my-4 grid grid-cols-[1fr_auto] gap-2">
        <dt>Total items</dt><dd>{totalItems}</dd>
        <dt>Subtotal</dt><dd>{money(subtotal)}</dd>
        <dt className="text-xl font-bold">Total</dt><dd className="text-xl font-bold">{money(subtotal)}</dd>
      </dl>
      <div className="flex flex-col gap-2">
        <button className="btn btn-primary" onClick={submit}>Submit Order</button>
        <Link className="btn btn-outline" to="/menu">Continue Shopping</Link>
      </div>
      <p className="mt-3 text-sm">Demo only. No order is sent to a restaurant and no payment is taken.</p>
    </aside>
  )
}
