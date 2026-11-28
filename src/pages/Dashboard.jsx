import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import {
  AlertTriangle,
  Building,
  DollarSign,
  TrendingUp,
  ChevronRight,
  HardHat,
} from 'lucide-react'
import { PageHeader, Card, CardHeader, StatCard, ProgressBar, Badge, AlertBanner } from '../components/ui'

// Datos del caso ancla (Obra Clara S.A.S.)
export const PROYECTOS_INICIALES = [
  {
    id: 'proy-laureles',
    nombre: 'Apt 78 m² Laureles (Cocina y Baño)',
    cliente: 'Familia Gómez',
    contratista: 'Contratista Integral (Llave en mano)',
    presupuesto: 21900000,
    costoReal: 13140000,
    avance: 60,
    estado: 'EN_EJECUCION',
    desviacion: 0,
    alerta: false,
  },
  {
    id: 'proy-sabaneta',
    nombre: 'Casa 120 m² Sabaneta (Por Etapas)',
    cliente: 'Dra. Patricia Arango',
    contratista: 'Maestro de obra (Administración)',
    presupuesto: 38500000,
    costoReal: 27100000,
    avance: 50,
    estado: 'EN_EJECUCION',
    desviacion: 18, // 18% de sobrecosto (caso ancla del problema)
    alerta: true,
    motivoAlerta: 'Sobrecosto acumulado en materiales (+18%) detectado en solicitud de desembolso.',
  },
  {
    id: 'proy-belen',
    nombre: 'Apt 63 m² Belén (Cocina integral)',
    cliente: 'Andrés Felipe Morales',
    contratista: 'Taller de Acabados',
    presupuesto: 14700000,
    costoReal: 4410000,
    avance: 30,
    estado: 'EN_EJECUCION',
    desviacion: 0,
    alerta: false,
  },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [proyectos] = useState(PROYECTOS_INICIALES)

  const formatearDinero = (monto) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(monto)

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Encabezado de bienvenida */}
      <PageHeader
        title="Portafolio de Remodelaciones"
        subtitle={
          <>
            Bienvenida, <strong>{user?.nombre}</strong> · Supervisión activa de obras
          </>
        }
        actions={
          <Link
            to="/campo"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 hover:border-stone-400 hover:text-stone-900 text-sm font-semibold shadow-card transition-colors"
          >
            <HardHat className="w-4 h-4 text-stone-500" />
            <span>Vista de Campo</span>
          </Link>
        }
      />

      {/* Alerta Destacada US-06 (Caso Sabaneta) — rojo reservado para lo crítico */}
      <AlertBanner tono="alerta" title="Alerta de sobrecosto detectada (US-06 / RF-09)">
        La obra <strong>Casa 120 m² Sabaneta</strong> presenta una desviación del <strong>+18% en materiales</strong>.
        La regla de Postgres notificó esta alerta en el momento del registro.
      </AlertBanner>

      {/* Métricas rápidas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Obras Activas" value={`${proyectos.length} proyectos`} icon={Building} />
        <StatCard
          label="Presupuesto Comprometido"
          value={formatearDinero(proyectos.reduce((acc, p) => acc + p.presupuesto, 0))}
          icon={DollarSign}
        />
        <StatCard
          label="Costo Real Incurrido"
          value={formatearDinero(proyectos.reduce((acc, p) => acc + p.costoReal, 0))}
          icon={TrendingUp}
        />
      </div>

      {/* Lista de Proyectos Activos */}
      <Card>
        <CardHeader
          title="Obras en Supervisión"
          subtitle="Haz clic en cualquier proyecto para gestionar su alcance oficial y cotizaciones"
          action={<span className="text-xs text-stone-400 font-medium">Actualizado al último reporte</span>}
        />

        <div className="divide-y divide-stone-100">
          {proyectos.map((p) => (
            <Link
              key={p.id}
              to={`/proyectos/${p.id}`}
              className="block p-5 hover:bg-stone-50 transition-colors group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-stone-900 text-sm group-hover:text-brand-700 transition-colors">
                      {p.nombre}
                    </span>
                    {p.alerta && (
                      <Badge tono="alerta">
                        <AlertTriangle className="w-3 h-3" />
                        Desviación +{p.desviacion}%
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-stone-500">
                    Cliente: <strong>{p.cliente}</strong> · Contratista: {p.contratista}
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Barra de avance */}
                  <div className="w-32">
                    <div className="flex justify-between text-xs font-semibold text-stone-500 mb-1">
                      <span>Avance</span>
                      <span>{p.avance}%</span>
                    </div>
                    <ProgressBar value={p.avance} tono={p.alerta ? 'alerta' : 'neutral'} />
                  </div>

                  {/* Costos */}
                  <div className="text-right">
                    <div className="text-xs text-stone-400">Presupuesto / Real</div>
                    <div className="text-xs font-bold text-stone-800 cifra-destacada">
                      {formatearDinero(p.costoReal)} / {formatearDinero(p.presupuesto)}
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-stone-600 transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}
