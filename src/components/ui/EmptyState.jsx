/**
 * Estado vacío de una sección: icono discreto, título serif y explicación.
 * Sustituye los paneles verdes/colores que solo decían "aquí va algo".
 */
export default function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-stone-200 p-10 text-center ${className}`}>
      {Icon && <Icon className="w-10 h-10 text-stone-300 mx-auto" />}
      <h3 className="font-display text-base font-bold text-stone-900 mt-3">{title}</h3>
      {description && <p className="text-sm text-stone-500 max-w-md mx-auto mt-1.5">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
