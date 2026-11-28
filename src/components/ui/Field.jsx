export function Label({ children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs font-semibold uppercase tracking-wide text-stone-500 mb-1.5">
      {children}
    </label>
  )
}

const BASE_INPUT =
  'w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25 disabled:bg-stone-50 disabled:text-stone-400'

export function Input({ className = '', ...props }) {
  return <input className={`${BASE_INPUT} ${className}`} {...props} />
}

export function Select({ className = '', children, ...props }) {
  return (
    <select className={`${BASE_INPUT} ${className}`} {...props}>
      {children}
    </select>
  )
}

export function Textarea({ className = '', rows = 3, ...props }) {
  return <textarea rows={rows} className={`${BASE_INPUT} ${className}`} {...props} />
}

/** Campo completo: etiqueta + control + pista / error. */
export function Field({ label, htmlFor, hint, error, children }) {
  return (
    <div>
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {hint && !error && <p className="text-xs text-stone-400 mt-1">{hint}</p>}
      {error && <p className="text-xs text-alerta mt-1">{error}</p>}
    </div>
  )
}
