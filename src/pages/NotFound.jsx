import { Link } from 'react-router-dom'
import { Construction, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center text-center px-6">
      <div className="w-14 h-14 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-card">
        <Construction className="w-7 h-7" />
      </div>
      <h1 className="text-3xl font-bold text-stone-900 mt-5">404</h1>
      <p className="font-display text-lg text-stone-700">Zona en construcción</p>
      <p className="text-sm text-stone-500 mt-2 max-w-sm">
        Parece que te perdiste en medio de la remodelación. Esta página no existe o aún está en obra negra.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-card transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>
    </div>
  )
}
