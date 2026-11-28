const TONOS = {
  neutral: 'bg-stone-700',
  brand: 'bg-brand-600',
  alerta: 'bg-alerta',
}

/** Barra de avance física. Gris grafito por defecto; rojo solo si hay alerta. */
export default function ProgressBar({ value = 0, tono = 'neutral', className = '' }) {
  const pct = Math.min(100, Math.max(0, Number(value) || 0))
  return (
    <div className={`w-full bg-stone-200 rounded-full h-2 overflow-hidden ${className}`}>
      <div className={`h-2 rounded-full transition-all ${TONOS[tono]}`} style={{ width: `${pct}%` }} />
    </div>
  )
}
