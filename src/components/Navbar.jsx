import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logoImmersia from '../../logo.png'
import MotionToggle from './MotionToggle.jsx'

const navItems = [
  { label: 'Accueil', href: '/' },
  { label: 'Expériences', href: '/experiences' },
  { label: 'Événements', href: '/evenements' },
  { label: 'Infos pratiques', href: '/infos-pratiques' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-immersia-secondary/10 hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2 ${
      isActive ? 'bg-immersia-secondary/10 text-immersia-secondary' : 'text-immersia-primary'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-immersia-secondary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
      >
        Aller au contenu principal
      </a>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Navigation principale"
      >
        <NavLink
          to="/"
          className="flex items-center gap-3 rounded focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
          aria-label="Immersia - retour à l'accueil"
        >
          <img src={logoImmersia} alt="Logo Immersia" className="h-10 w-auto sm:h-12" />
        </NavLink>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
        <MotionToggle />
          <NavLink
            to="/infos-pratiques"
            className="rounded-full bg-immersia-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
            style={{ color: 'white' }}
            aria-label="Réserver une expérience Immersia"
          >
            Réserver
          </NavLink>
        </div>

        <button
          type="button"
          className="rounded-full border border-immersia-primary p-3 text-immersia-primary lg:hidden focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
          aria-label={isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <div id="menu-mobile" className="border-t border-gray-100 bg-white px-4 pb-5 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-3">
              <MotionToggle />
              <NavLink
                to="/infos-pratiques"
                style={{ color: 'white'}}
                className="rounded-full bg-immersia-primary p-3 text-white transition-colors hover:bg-immersia-secondary lg:hidden focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"                onClick={() => setIsOpen(false)}
              >
                Réserver
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
