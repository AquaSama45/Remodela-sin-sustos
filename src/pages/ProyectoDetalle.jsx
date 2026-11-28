import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PROYECTOS_INICIALES } from './Dashboard'
import AlcanceForm from '../features/proyectos/AlcanceForm'
import ComparadorCotizaciones from '../features/cotizaciones/ComparadorCotizaciones'
import HitosPagoPanel from '../features/hitos/HitosPagoPanel'
import { ArrowLeft, Layers, FileSpreadsheet, TrendingUp, DollarSign, AlertTriangle } from 'lucide-react'
import { Badge, Tabs, EmptyState } from '../components/ui'

const PESTANAS = [
  { id: 'alcance', label: '1. Alcance Oficial', icon: Layers },
  { id: 'cotizaciones', label: '2. Cotizaciones y Acuerdo', icon: FileSpreadsheet },
  { id: 'avance', label: '3. Avance de Obra', icon: TrendingUp },
  { id: 'pagos', label: '4. Hitos y Pagos', icon: DollarSign },
]

export default function ProyectoDetalle() {
  const { id } = useParams()
  const proyecto = PROYECTOS_INICIALES.find((p) => p.id === id) || PROYECTOS_INICIALES[0]

  const [tabActiva, setTabActiva] = useState('cotizaciones')

  const formatearDinero = (monto) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(monto)

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Botón de regreso y encabezado (OCULTO EN IMPRESIÓN) */}
      <div className="no-print">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-800 transition-colors mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Portafolio</span>
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-bold text-stone-900">{proyecto.nombre}</h1>
              {proyecto.alerta && (
                <Badge tono="alerta">
                  <AlertTriangle className="w-3 h-3" />
                  Desviación +{proyecto.desviacion}%
                </Badge>
              )}
            </div>
            <p className="text-sm text-stone-500 mt-1">
              Cliente: <strong>{proyecto.cliente}</strong> · Modalidad: {proyecto.contratista}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Presupuesto Asignado</div>
            <div className="cifra-destacada text-lg font-bold text-stone-900 mt-0.5">
              {formatearDinero(proyecto.presupuesto)}
            </div>
          </div>
        </div>
      </div>

      {/* Barra de pestañas (OCULTO EN IMPRESIÓN) */}
      <div className="no-print">
        <Tabs
          tabs={PESTANAS.map((t) =>
            t.id === 'avance' ? { ...t, label: `3. Avance de Obra (${proyecto.avance}%)` } : t,
          )}
          activa={tabActiva}
          onChange={setTabActiva}
        />
      </div>

      {/* Contenido de la pestaña activa */}
      <div>
        {tabActiva === 'alcance' && <AlcanceForm proyecto={proyecto} />}

        {tabActiva === 'cotizaciones' && <ComparadorCotizaciones proyecto={proyecto} />}

        {tabActiva === 'avance' && (
          <EmptyState
            icon={TrendingUp}
            title="Historial y Desviaciones de Avance"
            description="Los reportes que envían los contratistas desde su celular en campo (US-05) se reflejan aquí en tiempo real con cálculo automático de desviación (US-06)."
          />
        )}

        {tabActiva === 'pagos' && <HitosPagoPanel proyecto={proyecto} />}
      </div>
    </div>
  )
}
