/**
 * Contenedor base: superficie blanca, borde piedra y sombra discreta.
 * Esquinas redondeadas de forma contenida (nada de gigantes 2xl).
 */
export default function Card({ className = '', children }) {
  return (
    <div className={`bg-white border border-stone-200 rounded-xl shadow-card ${className}`}>
      {children}
    </div>
  )
}

/** Encabezado de tarjeta con título serif, subtítulo opcional y acción a la derecha. */
export function CardHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={`px-5 py-4 border-b border-stone-100 flex items-center justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <h2 className="font-display font-bold text-stone-900 text-base">{title}</h2>
        {subtitle && <p className="text-xs text-stone-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
