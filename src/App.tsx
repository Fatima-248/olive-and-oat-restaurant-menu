import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { EmptyState } from './components/EmptyState'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import Cart from './pages/Cart'
import Confirmation from './pages/Confirmation'
import Home from './pages/Home'
import MealDetails from './pages/MealDetails'
import Menu from './pages/Menu'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:bg-white focus:p-3">Skip to content</a>
      <Navbar />
      <main id="main" className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:id" element={<MealDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="*" element={<EmptyState icon={Compass} title="Page not found" text="That page doesn't exist."><Link className="btn btn-primary" to="/">Back to Home</Link></EmptyState>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
