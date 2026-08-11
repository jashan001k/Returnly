import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, RotateCcw, ShieldCheck, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'My Products', icon: Package },
  { to: '/returns', label: 'Return Requests', icon: RotateCcw },
]

export default function Sidebar({ open, onClose }) {
  const { isAdmin } = useAuth()

  const navItems = isAdmin
    ? [...links, { to: '/admin/returns', label: 'Manage Requests', icon: ShieldCheck }]
    : links

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0
                   lg:flex flex-col transition-transform duration-300 ease-in-out
                   bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl
                   border-r border-white/40 dark:border-white/10 flex
                   ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/40 dark:border-white/10">
          <a href="/dashboard" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <ShieldCheck size={18} className="text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight text-slate-800 dark:text-white">Returnly</span>
          </a>
          <button onClick={onClose} className="lg:hidden text-slate-500">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-accent-500 text-white shadow-lg shadow-brand-500/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-5 border-t border-white/40 dark:border-white/10">
          <div className="glass-card !bg-gradient-to-br !from-brand-500/10 !to-accent-500/10 p-4">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Need help?</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Check the Swagger docs at <span className="font-mono">/swagger-ui.html</span></p>
          </div>
        </div>
      </aside>
    </>
  )
}
