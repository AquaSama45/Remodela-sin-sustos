const VARIANTES = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-card',
  secondary:
    'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50 hover:border-stone-400 hover:text-stone-900',
  ghost: 'text-stone-600 hover:bg-stone-100 hover:text-stone-900',
  danger:
    'bg-white text-alerta border border-alerta-border hover:bg-alerta-light',
  dark: 'bg-stone-800 text-white hover:bg-stone-700',
}

const TAMANOS = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-lg gap-2',
  lg: 'h-11 px-5 text-sm rounded-lg gap-2',
}

/**
 * Botón base de la aplicación.
 * variantes: primary (CTA ámbar) · secondary · ghost · danger · dark
 * tamaños: sm · md · lg
 */
export default function Button({
  variante = 'primary',
  tamano = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50 disabled:pointer-events-none ${VARIANTES[variante]} ${TAMANOS[tamano]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
