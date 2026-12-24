import { Star } from 'lucide-react'

const stars = (fill: string) => [1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} className={`shrink-0 ${fill}`} />)

export function Rating({ value }: { value: number }) {
  return (
    <p className="flex items-center gap-2 text-sm">
      <span aria-hidden className="relative inline-flex">
        <span className="flex">{stars('text-forest')}</span>
        <span className="absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>{stars('fill-mustard text-forest')}</span>
      </span>
      <span aria-hidden>{value.toFixed(1)} (demo rating)</span>
      <span className="sr-only">Sample demo rating: {value.toFixed(1)} out of 5</span>
    </p>
  )
}
