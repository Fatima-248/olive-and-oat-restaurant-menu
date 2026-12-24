import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { CategoryFilter } from '../components/CategoryFilter'
import { EmptyState } from '../components/EmptyState'
import { MealCard } from '../components/MealCard'
import { SearchBar } from '../components/SearchBar'
import { meals } from '../data/meals'
import { categories } from '../types'

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const category = categories.find((c) => c === params.get('category')) ?? 'All Items'
  const select = (c: string) => setParams(c === 'All Items' ? {} : { category: c }, { replace: true })
  const found = meals.filter((m) => (category === 'All Items' || m.category === category)
    && m.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="wrap py-8">
      <div className="mb-6 rounded-br-[5rem] bg-sage p-6 sm:p-10">
        <h1 className="text-4xl text-forest sm:text-6xl">Explore Our Menu</h1>
        <p className="mt-2">Made to order with fresh ingredients. Pick a category or search by name.</p>
      </div>
      <div className="mb-4 space-y-4">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter active={category} onSelect={select} />
        <p role="status">{found.length} {found.length === 1 ? 'meal' : 'meals'} found</p>
      </div>
      {found.length ? (
        <><h2 className="sr-only">Meals</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{found.map((m) => <MealCard key={m.id} meal={m} />)}</div></>
      ) : (
        <EmptyState icon={SearchX} title="No meals found" text="Try another name or category.">
          <button className="btn btn-primary" onClick={() => { setQuery(''); select('All Items') }}>Clear Filters</button>
        </EmptyState>
      )}
    </div>
  )
}
