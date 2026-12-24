import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, UtensilsCrossed } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { QuantitySelector } from '../components/QuantitySelector'
import { SafeImage } from '../components/SafeImage'
import { Rating } from '../components/Rating'
import { useToast } from '../components/Toast'
import { meals } from '../data/meals'
import { ingredientImages } from '../data/ingredientImages'
import { useCart } from '../hooks/useCart'
import { money, type Meal } from '../types'

export default function MealDetails() {
  const { id } = useParams()
  const meal = meals.find((m) => String(m.id) === id)
  if (!meal) return (
    <EmptyState icon={UtensilsCrossed} title="Meal not found" text="This dish isn't on our menu.">
      <Link className="btn btn-primary" to="/menu">Back to Menu</Link>
    </EmptyState>
  )
  return <Details key={meal.id} meal={meal} />
}

function Details({ meal }: { meal: Meal }) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const toast = useToast()
  return (
    <div className="wrap py-8">
      <Link className="btn mb-4 px-0 text-forest" to="/menu"><ArrowLeft aria-hidden size={18} /> Back to Menu</Link>
      <article className="grid gap-8 md:grid-cols-[3fr_2fr]">
        <SafeImage src={meal.image} alt={meal.name} className="aspect-square w-full min-w-0 self-start rounded-t-[8rem] rounded-b-xl" />
        <div className="space-y-4">
          <p><span className="rounded bg-sage px-2 py-1">{meal.category}</span>{' '}
            <span className={`rounded px-2 py-1 font-bold ${meal.available ? 'bg-white' : 'bg-rose'}`}>{meal.available ? 'Available' : 'Unavailable'}</span></p>
          <h1 className="text-5xl text-forest">{meal.name}</h1>
          <Rating value={meal.rating} />
          <p className="text-lg">{meal.description}</p>
          <p className="text-2xl font-bold">{money(meal.price)}</p>
          <h2 className="text-2xl">Ingredients</h2>
          <ul className="grid grid-cols-3 gap-2 lg:grid-cols-4">
            {meal.ingredients.map((i) => (
              <li key={i} className="flex flex-col items-center gap-1 rounded-lg bg-white p-2 text-center text-sm">
                {ingredientImages[i]
                  ? <img src={ingredientImages[i]} alt="" width="40" height="40" className="size-10" />
                  : <span aria-hidden className="size-10 rounded-full bg-sage" />}
                {i}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {meal.available && <QuantitySelector name={meal.name} value={quantity} onChange={setQuantity} />}
            <button className="btn btn-primary grow" disabled={!meal.available}
              onClick={() => { addToCart(meal.id, quantity); toast('Meal added to cart!') }}>Add to Cart</button>
          </div>
        </div>
      </article>
    </div>
  )
}
