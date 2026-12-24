import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export function EmptyState({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children: ReactNode }) {
  return (
    <div className="wrap flex flex-col items-center gap-4 py-16 text-center">
      <Icon aria-hidden size={56} className="text-forest" />
      <h1 className="text-3xl">{title}</h1>
      <p>{text}</p>
      {children}
    </div>
  )
}
