import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, ReceiptText } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { money, type Order } from '../types'

function readOrder(): Order | null {
  try {
    const o = JSON.parse(sessionStorage.getItem('olive-oat-order') ?? 'null') as Order | null
    return o && typeof o.number === 'string' && Array.isArray(o.lines) && o.lines.length ? o : null
  } catch {
    return null
  }
}

export default function Confirmation() {
  const order = (useLocation().state as Order | null) ?? readOrder()
  if (!order) return (
    <EmptyState icon={ReceiptText} title="No recent order" text="Submit an order from your cart to see it here.">
      <Link className="btn btn-primary" to="/">Back to Home</Link>
    </EmptyState>
  )
  return (
    <EmptyState icon={CheckCircle2} title="Your order has been submitted successfully!" text="This is a local demo, not a real restaurant order.">
      <div className="w-full max-w-lg rounded-xl bg-white p-5 text-left">
        <p>Order number: <strong>{order.number}</strong></p>
        <p>Submitted: {new Date(order.date).toLocaleString('en')}</p>
        <ul className="my-4 divide-y divide-forest/20 border-y border-forest/20">
          {order.lines.map((l) => (
            <li key={l.name} className="flex justify-between gap-4 py-2">
              <span>{l.name}<br /><small>{l.quantity} × {money(l.price)}</small></span>
              <strong>{money(l.quantity * l.price)}</strong>
            </li>
          ))}
        </ul>
        <p className="flex justify-between text-xl font-bold"><span>Total</span><span>{money(order.total)}</span></p>
      </div>
      <Link className="btn btn-primary" to="/">Back to Home</Link>
    </EmptyState>
  )
}
