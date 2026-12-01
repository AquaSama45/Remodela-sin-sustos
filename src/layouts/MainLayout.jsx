import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { LogOut, LayoutDashboard, HardHat, Building2, User } from 'lucide-react'
import './MainLayout.css'

export default function MainLayout() {
  const { user, rol, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      <aside className="sidebar flex flex-col justify-between">
        <div>
          <div className="logo">
            <span className="logo-marca">
              <Building2 className="w-5 h-5" />
            </span>
            <span className="leading-tight">
              Remodela
              <br />
              sin sustos
            </span>
          </div>

          <nav className="mt-6">
            <NavLink to="/" end className="flex items-center gap-2.5">
              <LayoutDashboard className="w-4 h-4" />
              <span>Portafolio de Obras</span>
            </NavLink>

            {/* Acceso a campo para coordinación/supervisión */}
            <NavLink to="/campo" className="flex items-center gap-2.5">
              <HardHat className="w-4 h-4" />
              <span>Vista de Campo</span>
            </NavLink>
          </nav>
        </div>

        {/* Tarjeta de usuario logueado y botón de logout */}
        <div className="pt-4 border-t border-stone-200 mt-auto">
          <div className="flex items-center gap-2.5 mb-3 px-1">
            <div className="w-9 h-9 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-500">
              <User className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-sm font-semibold text-stone-800 truncate">{user?.nombre || 'Usuario'}</div>
              <div className="text-xs text-stone-400 uppercase tracking-wide">{rol}</div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-stone-500 hover:text-alerta hover:bg-alerta-light rounded-lg transition-colors border border-stone-200"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
