import { categories } from '../types'

export function CategoryFilter({ active, onSelect }: { active: string; onSelect: (c: string) => void }) {
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      {['All Items', ...categories].map((c) => (
        <button key={c} aria-pressed={active === c} onClick={() => onSelect(c)}
          className={`btn ${active === c ? 'btn-primary underline underline-offset-4' : 'bg-white hover:bg-sage'}`}>{c}</button>
      ))}
    </div>
  )
}
