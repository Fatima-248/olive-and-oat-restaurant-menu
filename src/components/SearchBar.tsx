import { Search, X } from 'lucide-react'

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex min-h-12 items-center gap-2 rounded-lg border-2 border-forest/30 bg-white pl-3">
      <Search aria-hidden size={20} />
      <label htmlFor="search" className="sr-only">Search meals by name</label>
      <input id="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search for your favorite meal..." className="min-h-11 min-w-0 grow" />
      {value && <button className="btn px-3" aria-label="Clear search" onClick={() => onChange('')}><X size={18} /></button>}
    </div>
  )
}
