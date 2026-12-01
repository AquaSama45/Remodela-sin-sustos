/**
 * Pestañas con subrayado. La pestaña activa marca con el acento ámbar;
 * el resto permanece en gris para no competir con el contenido.
 */
export default function Tabs({ tabs, activa, onChange, className = '' }) {
  return (
    <div className={`border-b border-stone-200 ${className}`}>
      <nav className="flex gap-1 sm:gap-6 overflow-x-auto">
        {tabs.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className={`pb-3 pt-1 px-1 text-sm font-semibold flex items-center gap-2 border-b-2 -mb-px transition-colors whitespace-nowrap ${
                activa === t.id
                  ? 'border-brand-600 text-stone-900'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span>{t.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
