import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { CartItem } from '../components/CartItem'
import { CartSummary } from '../components/CartSummary'
import { EmptyState } from '../components/EmptyState'
import { useCart } from '../hooks/useCart'

export default function Cart() {
  const { cartItems } = useCart()
  if (!cartItems.length) return (
    <EmptyState icon={ShoppingBag} title="Your cart is looking a little empty." text="Add something tasty from the menu.">
      <Link className="btn btn-primary" to="/menu">Explore Menu</Link>
    </EmptyState>
  )
  return (
    <div className="wrap py-8">
      <h1 className="mb-6 text-5xl text-forest">Your cart</h1>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <ul className="space-y-3">{cartItems.map((i) => <CartItem key={i.meal.id} item={i} />)}</ul>
        <CartSummary />
      </div>
    </div>
  )
}
