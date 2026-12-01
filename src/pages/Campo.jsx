import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import RegistroAvanceForm from '../features/avance/RegistroAvanceForm'
import CotizacionForm from '../features/cotizaciones/CotizacionForm'
import { HardHat, LogOut, ArrowLeft, FileText, TrendingUp } from 'lucide-react'

// Obras del caso ancla
const PROYECTOS_CAMPO = [
  { id: 'proy-laureles', nombre: 'Apt 78 m² Laureles (Cocina y Baño)' },
  { id: 'proy-sabaneta', nombre: 'Casa 120 m² Sabaneta (Por Etapas)' },
  { id: 'proy-belen', nombre: 'Apt 63 m² Belén (Cocina integral)' },
]

export default function Campo() {
  const { user, rol, proyectosAsignados, logout } = useAuth()
  const navigate = useNavigate()

  // Filtro de proyectos según asignación del contratista (US-11 / RNF-03)
  const misProyectos = rol === 'coordinador'
    ? PROYECTOS_CAMPO
    : PROYECTOS_CAMPO.filter((p) => proyectosAsignados?.includes(p.id))

  const [proyectoSeleccionado] = useState(() => misProyectos[0] || PROYECTOS_CAMPO[0])
  const [pestanaActiva, setPestanaActiva] = useState('cotizar') // 'cotizar' (US-02) o 'avance' (US-05)

  const handleSalir = () => {
    if (rol === 'contratista') {
      logout()
      navigate('/login')
    } else {
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 pb-12">
      {/* Barra superior de obra (Mobile-first) */}
      <header className="bg-white border-b border-stone-200 px-4 py-3 sticky top-0 z-20 shadow-card">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 bg-brand-600 rounded-lg text-white">
              <HardHat className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-bold text-sm leading-tight text-stone-900">{user?.nombre || 'Vista de Campo'}</h1>
              <p className="text-xs text-stone-500">
                {proyectoSeleccionado?.nombre || 'Obra asignada'}
              </p>
            </div>
          </div>
          <button
            onClick={handleSalir}
            className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-stone-50 text-stone-600 hover:text-stone-900 px-3 py-2 rounded-lg border border-stone-300 transition-colors"
          >
            {rol === 'contratista' ? (
              <>
                <LogOut className="w-3.5 h-3.5 text-stone-400" />
                <span>Salir</span>
              </>
            ) : (
              <>
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Contenedor phone-first (máximo 480px, centrado) */}
      <main className="max-w-md mx-auto p-4 pt-3 space-y-3">
        {/* Selector de modo para el contratista: Cotizar vs Reportar Avance */}
        <div className="bg-stone-200/70 p-1 rounded-lg grid grid-cols-2 gap-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === 'cotizar'}
            onClick={() => setPestanaActiva('cotizar')}
            className={`py-2.5 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              pestanaActiva === 'cotizar'
                ? 'bg-white text-stone-900 shadow-card'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Cotizar obra</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === 'avance'}
            onClick={() => setPestanaActiva('avance')}
            className={`py-2.5 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              pestanaActiva === 'avance'
                ? 'bg-white text-stone-900 shadow-card'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Reportar avance</span>
          </button>
        </div>

        {/* Formulario según pestaña seleccionada */}
        <div className="bg-white rounded-xl shadow-card border border-stone-200 p-4 sm:p-5">
          {pestanaActiva === 'cotizar' ? (
            <div>
              <div className="mb-4 pb-3 border-b border-stone-100">
                <h2 className="text-base font-bold text-stone-900">Cotización de Remodelación</h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Estructura fija en 5 categorías obligatorias y cláusula de exclusiones (<strong>RF-03</strong> · US-02).
                </p>
              </div>

              <CotizacionForm proyecto={proyectoSeleccionado} />
            </div>
          ) : (
            <div>
              <div className="mb-4 pb-3 border-b border-stone-100">
                <h2 className="text-base font-bold text-stone-900">Registro de Jornada en Obra</h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Reporte de avance y costos reales con guardado local automático (<strong>RF-07, RF-09</strong> · US-05).
                </p>
              </div>

              <RegistroAvanceForm />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
