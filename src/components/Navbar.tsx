import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Leaf, Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../hooks/useCart'

const link = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center border-b-2 px-2 ${isActive ? 'border-mustard' : 'border-transparent hover:border-white/50'}`

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { totalItems } = useCart()
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-40 bg-forest text-white">
      <nav aria-label="Main" className="wrap flex min-h-16 flex-wrap items-center gap-2">
        <Link to="/" onClick={close} className="mr-auto flex items-center gap-2 font-display text-2xl">
          <Leaf aria-hidden className="text-rose" /> Olive & Oat
        </Link>
        <div id="links" className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col pb-3 sm:order-none sm:flex sm:w-auto sm:flex-row sm:gap-4 sm:pb-0`}>
          <NavLink to="/" end className={link} onClick={close}>Home</NavLink>
          <NavLink to="/menu" className={link} onClick={close}>Menu</NavLink>
        </div>
        <NavLink to="/cart" onClick={close} className={link} aria-label={`Cart, ${totalItems} items`}>
          <ShoppingBag aria-hidden />
          <span aria-hidden className="ml-1 min-w-6 rounded-full bg-mustard px-1.5 text-center text-sm font-bold text-ink">{totalItems}</span>
        </NavLink>
        <button className="btn px-2 sm:hidden" aria-expanded={open} aria-controls="links" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  )
}
