import { Minus, Plus } from 'lucide-react'

export function QuantitySelector({ name, value, onChange }: { name: string; value: number; onChange: (n: number) => void }) {
  return (
    <div role="group" aria-label={`Quantity of ${name}`} className="inline-flex items-center rounded-lg border-2 border-forest/30 bg-white">
      <button className="btn px-3" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}><Minus size={18} /></button>
      <output className="min-w-8 text-center font-bold">{value}</output>
      <button className="btn px-3" aria-label="Increase quantity" disabled={value >= 99} onClick={() => onChange(value + 1)}><Plus size={18} /></button>
    </div>
  )
}
