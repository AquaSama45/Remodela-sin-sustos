const TONOS = {
  neutral: 'bg-stone-100 text-stone-600 border-stone-200',
  strong: 'bg-stone-800 text-white border-stone-800',
  brand: 'bg-brand-50 text-brand-700 border-brand-200',
  alerta: 'bg-alerta-light text-alerta border-alerta-border',
}

/**
 * Etiqueta pequeña. Por defecto neutra (monocromo);
 * usa "alerta" solo para desviaciones críticas y "brand" para énfasis.
 */
export default function Badge({ tono = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap ${TONOS[tono]} ${className}`}
    >
      {children}
    </span>
  )
}
