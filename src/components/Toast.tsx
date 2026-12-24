import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { CheckCircle2, X } from 'lucide-react'

const ToastContext = createContext<(message: string) => void>(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext.Provider value={(message) => setToast({ id: Date.now(), message })}>
      {children}
      <div role="status" className="fixed inset-x-4 bottom-4 z-50 flex justify-center sm:justify-end">
        {toast && (
          <div className="flex items-center gap-3 rounded-lg bg-forest py-1 pl-4 pr-1 text-white shadow-lg">
            <CheckCircle2 aria-hidden className="text-mustard" />
            <span>{toast.message}</span>
            <button className="btn px-3" aria-label="Close notification" onClick={() => setToast(null)}><X size={18} /></button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}
