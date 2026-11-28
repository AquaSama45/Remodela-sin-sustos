/**
 * Tarjeta de métrica. Icono en chip neutro (monocromo):
 * el color se reserva para alertas y CTAs, no para decorar.
 */
export default function StatCard({ label, value, icon: Icon, hint }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-card flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">{label}</div>
        <div className="cifra-destacada text-xl font-bold text-stone-900 mt-1 truncate">{value}</div>
        {hint && <div className="text-xs text-stone-400 mt-0.5">{hint}</div>}
      </div>
      {Icon && (
        <div className="w-10 h-10 rounded-lg bg-stone-100 text-stone-500 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  )
}
