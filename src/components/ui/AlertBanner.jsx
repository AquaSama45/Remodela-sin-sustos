import { AlertTriangle } from 'lucide-react'

const TONOS = {
  alerta: {
    wrapper: 'bg-alerta-light border-alerta',
    title: 'text-alerta',
    body: 'text-stone-700',
    icon: 'text-alerta',
  },
  brand: {
    wrapper: 'bg-brand-50 border-brand-500',
    title: 'text-brand-800',
    body: 'text-stone-700',
    icon: 'text-brand-600',
  },
  neutral: {
    wrapper: 'bg-stone-50 border-stone-400',
    title: 'text-stone-800',
    body: 'text-stone-600',
    icon: 'text-stone-500',
  },
}

/** Aviso destacado con borde izquierdo. "alerta" solo para situaciones críticas reales. */
export default function AlertBanner({ tono = 'alerta', title, icon: Icon = AlertTriangle, children }) {
  const t = TONOS[tono] || TONOS.alerta
  return (
    <div className={`${t.wrapper} border-l-4 p-4 rounded-lg flex items-start gap-3`}>
      <Icon className={`w-5 h-5 ${t.icon} shrink-0 mt-0.5`} />
      <div className="text-sm min-w-0">
        <div className={`font-bold ${t.title}`}>{title}</div>
        <div className={`${t.body} text-xs mt-0.5 leading-relaxed`}>{children}</div>
      </div>
    </div>
  )
}
