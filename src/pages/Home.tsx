import { Link } from 'react-router-dom'
import { CakeSlice, CupSoda, Salad, Soup, Utensils } from 'lucide-react'
import { MealCard } from '../components/MealCard'
import { SafeImage } from '../components/SafeImage'
import { meals, popularIds } from '../data/meals'
import { categories } from '../types'

const icons = [Utensils, Soup, Salad, CakeSlice, CupSoda]
const tints = ['bg-rose', 'bg-sage', 'bg-white', 'bg-mustard', 'bg-sage']
const photo = (id: number) => meals.find((m) => m.id === id)!

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-8 py-10 md:grid-cols-[1.1fr_1fr] md:py-16">
        <div>
          <h1 className="text-6xl text-forest sm:text-7xl lg:text-8xl">Good Food.<br />Great Mood.</h1>
          <p className="my-6 max-w-md text-lg">Fresh ingredients, bold flavors, and unforgettable moments. Discover your next favorite meal.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/menu" className="btn btn-primary">Explore Our Menu</Link>
            <a href="#story" className="btn btn-outline">Discover Our Story</a>
          </div>
        </div>
        <div className="relative pb-8 pl-8">
          <SafeImage src={photo(7).image} alt="A fresh Mediterranean salad bowl" className="aspect-[4/5] w-full rounded-t-full" />
          <SafeImage src={photo(1).image} alt="Creamy mushroom pasta" className="absolute bottom-0 left-0 size-36 rounded-full border-8 border-oat sm:size-48" />
        </div>
      </section>

      <section className="wrap mb-16" aria-labelledby="popular">
        <h2 id="popular" className="mb-5 text-4xl">Popular Meals</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{popularIds.map((id) => <MealCard key={id} meal={photo(id)} />)}</div>
      </section>

      <section className="wrap" aria-labelledby="cats">
        <h2 id="cats" className="mb-5 text-4xl">What are you in the mood for?</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {categories.map((c, i) => {
            const Icon = icons[i]
            return (
              <li key={c} className="last:col-span-2 md:last:col-span-1">
                <Link to={`/menu?category=${encodeURIComponent(c)}`} className={`flex h-32 flex-col justify-between rounded-t-3xl p-4 font-display text-2xl hover:underline ${tints[i]}`}>
                  <Icon aria-hidden />{c}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section id="story" className="wrap mt-16 grid scroll-mt-20 gap-8 md:grid-cols-[2fr_3fr]">
        <SafeImage src={photo(9).image} alt="Crisp vegetables in a Greek salad" className="h-80 w-full rounded-br-[6rem]" />
        <div className="self-center rounded-tl-[4rem] bg-sage p-8">
          <h2 className="text-4xl">Our story</h2>
          <p className="mt-4 text-lg">Olive & Oat began with a simple idea: cook seasonal produce with care and serve it without fuss. Our kitchen makes dressings and sauces in house, and our tables are made for staying a while.</p>
        </div>
      </section>
    </>
  )
}
