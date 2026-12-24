import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-20 bg-forest text-white">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-3">
        <div><h2 className="text-3xl">Olive & Oat</h2><p>A modern organic bistro.</p></div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-2">
          <Link to="/">Home</Link><Link to="/menu">Menu</Link><Link to="/cart">Cart</Link>
        </nav>
        <address className="not-italic">
          Sample contact: 12 Garden Lane<br />hello@oliveandoat.example<br />+1 555 0100<br />
          Open daily, 10:00 to 22:00
        </address>
      </div>
      <p className="wrap border-t border-white/20 py-4 text-sm">© {new Date().getFullYear()} Olive & Oat. A university demo project. Ingredient art: Twemoji, CC BY 4.0.</p>
    </footer>
  )
}
