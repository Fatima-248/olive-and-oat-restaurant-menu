import { Trash2 } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { money, type CartItem as Item } from '../types'
import { QuantitySelector } from './QuantitySelector'
import { SafeImage } from './SafeImage'
import { useToast } from './Toast'

export function CartItem({ item: { meal, quantity } }: { item: Item }) {
  const { updateQuantity, removeFromCart } = useCart()
  const toast = useToast()
  return (
    <li className="flex gap-4 rounded-xl bg-white p-3">
      <SafeImage src={meal.image} alt={meal.name} className="size-20 shrink-0 rounded-lg sm:size-28" />
      <div className="min-w-0 grow">
        <h2 className="text-xl">{meal.name}</h2>
        <p>{money(meal.price)} each</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <QuantitySelector name={meal.name} value={quantity} onChange={(n) => updateQuantity(meal.id, n)} />
          <strong className="mr-auto">Subtotal: {money(meal.price * quantity)}</strong>
          <button className="btn px-3 text-forest hover:bg-rose" aria-label={`Remove ${meal.name}`}
            onClick={() => { removeFromCart(meal.id); toast('Item removed from cart.') }}><Trash2 size={18} /> Remove</button>
        </div>
      </div>
    </li>
  )
}
