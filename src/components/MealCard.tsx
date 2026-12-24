import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { money, type Meal } from '../types'
import { Rating } from './Rating'
import { SafeImage } from './SafeImage'
import { useToast } from './Toast'

export function MealCard({ meal }: { meal: Meal }) {
  const { addToCart } = useCart()
  const toast = useToast()
  return (
    <article className="group flex flex-col overflow-hidden rounded-t-[2.5rem] rounded-b-xl border border-forest/15 bg-white transition hover:shadow-lg">
      <SafeImage src={meal.image} alt={meal.name} className="aspect-square w-full object-center" />
      <div className="flex grow flex-col gap-2 p-4">
        <p className="flex flex-wrap justify-between gap-1 text-sm">
          <span className="rounded bg-sage px-2">{meal.category}</span>
          <span className={`rounded px-2 font-bold ${meal.available ? 'text-forest' : 'bg-rose'}`}>{meal.available ? 'Available' : 'Unavailable'}</span>
        </p>
        <h3 className="text-2xl">{meal.name}</h3>
        <Rating value={meal.rating} />
        <p>{meal.description}</p>
        <p className="grow text-sm"><strong>Main ingredients:</strong> {meal.ingredients.slice(0, 3).join(', ')}</p>
        <p className="text-xl font-bold text-forest">{money(meal.price)}</p>
        <div className="flex flex-wrap gap-2">
          <Link className="btn btn-outline grow" to={`/menu/${meal.id}`} aria-label={`View details of ${meal.name}`}>View Details</Link>
          <button className="btn btn-primary grow" disabled={!meal.available} aria-label={`Add ${meal.name} to cart`}
            onClick={() => { addToCart(meal.id); toast('Meal added to cart!') }}>
            <Plus aria-hidden size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
