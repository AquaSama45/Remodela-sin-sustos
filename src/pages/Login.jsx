import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { KeyRound, HardHat, UserCheck, Building2 } from 'lucide-react'
import { Button, Input, Label, Badge } from '../components/ui'

export default function Login() {
  const navigate = useNavigate()
  const { loginSimulado, isAuthenticated, rol } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Redirigir de forma segura en useEffect (NO durante el render)
  useEffect(() => {
    if (isAuthenticated) {
      if (rol === 'contratista') {
        navigate('/campo', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    }
  }, [isAuthenticated, rol, navigate])

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    loginSimulado('coordinador')
    navigate('/')
  }

  const handleQuickLogin = (usuarioKey) => {
    loginSimulado(usuarioKey)
    if (usuarioKey.startsWith('contratista')) {
      navigate('/campo')
    } else {
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
      <div className="bg-white border border-stone-200 p-6 sm:p-8 rounded-xl w-full max-w-lg shadow-card">
        {/* Marca */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-600 rounded-xl mb-3 shadow-card">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-stone-900">Remodela sin sustos</h1>
          <p className="text-sm text-stone-500 mt-1">
            Control de obras y cotizaciones · Obra Clara S.A.S.
          </p>
        </div>

        {/* Formulario tradicional */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <Label htmlFor="login-correo">Correo electrónico</Label>
            <Input
              id="login-correo"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu-correo@obraclara.com"
              required
            />
          </div>

          <div>
            <Label htmlFor="login-password">Contraseña</Label>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" tamano="lg" className="w-full">
            <KeyRound className="w-4 h-4" />
            Ingresar al sistema
          </Button>
        </form>

        {/* Separador de Desarrollo / Pruebas rápidas */}
        <div className="mt-8 pt-6 border-t border-dashed border-stone-300">
          <div className="mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Accesos rápidos por rol (modo desarrollo)
            </span>
          </div>
          <p className="text-xs text-stone-500 mb-4">
            Prueba cómo cada contratista solo ve las obras que tiene asignadas:
          </p>

          <div className="space-y-2">
            {/* Coordinador */}
            <button
              onClick={() => handleQuickLogin('coordinador')}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-white hover:bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
                  <UserCheck className="w-3.5 h-3.5 text-stone-500" />
                </span>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">Diana Cardona</div>
                  <div className="text-stone-500 text-xs">Coordinación General · Ve las 3 obras</div>
                </div>
              </div>
              <Badge>Coordinador</Badge>
            </button>

            {/* Subtítulo contratistas */}
            <div className="text-xs font-semibold text-stone-400 pt-2 pb-1">
              Contratistas de campo (3 tipos según caso ancla):
            </div>

            {/* Contratista 1: Carlos */}
            <button
              onClick={() => handleQuickLogin('contratista_carlos')}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-white hover:bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
                  <HardHat className="w-3.5 h-3.5 text-stone-500" />
                </span>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">Carlos Pérez (Integral - Llave en mano)</div>
                  <div className="text-stone-500 text-xs">Obra: Apt 78 m² Laureles</div>
                </div>
              </div>
              <Badge>Campo</Badge>
            </button>

            {/* Contratista 2: Gustavo */}
            <button
              onClick={() => handleQuickLogin('contratista_gustavo')}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-white hover:bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
                  <HardHat className="w-3.5 h-3.5 text-stone-500" />
                </span>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">Gustavo Osorio (Maestro - Administración)</div>
                  <div className="text-stone-500 text-xs">Obra: Casa 120 m² Sabaneta</div>
                </div>
              </div>
              <Badge>Campo</Badge>
            </button>

            {/* Contratista 3: Mateo */}
            <button
              onClick={() => handleQuickLogin('contratista_mateo')}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-white hover:bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
                  <HardHat className="w-3.5 h-3.5 text-stone-500" />
                </span>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">Mateo Henao (Taller de Acabados)</div>
                  <div className="text-stone-500 text-xs">Obra: Apt 63 m² Belén</div>
                </div>
              </div>
              <Badge>Campo</Badge>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
