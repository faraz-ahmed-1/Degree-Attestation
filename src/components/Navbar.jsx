import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Seal from './Seal'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/application', label: 'Attestation Form' },
  { to: '/payment', label: 'Payment' },
  { to: '/degree', label: 'My Degree' },
  { to: '/verify', label: 'Verify' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 border-b border-navy-100 bg-parchment-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/dashboard" className="flex items-center gap-2.5">
          <Seal className="h-9 w-9 text-navy-800" />
          <div className="leading-tight">
            <p className="font-display text-base font-semibold text-navy-900">Iqra University</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-navy-400">Degree Attestation</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-navy-800 text-parchment-50' : 'text-navy-600 hover:bg-navy-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-sm text-navy-500">{user?.email}</span>
          <button
            onClick={handleLogout}
            className="focus-ring rounded-md border border-navy-200 px-3 py-2 text-sm font-medium text-navy-700 hover:bg-navy-100"
          >
            Log out
          </button>
        </div>

        <button
          className="focus-ring rounded-md p-2 text-navy-700 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-navy-100 bg-parchment-50 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-navy-800 text-parchment-50' : 'text-navy-600 hover:bg-navy-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-navy-100 pt-3">
              <span className="text-sm text-navy-500">{user?.email}</span>
              <button onClick={handleLogout} className="text-sm font-medium text-red-600">
                Log out
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
