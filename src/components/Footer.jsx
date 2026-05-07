import { Mail, MapPin, Phone } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import logoImmersia from '../../logo.png'

export default function Footer() {
  return (
    <footer className="bg-immersia-primary" aria-label="Pied de page">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <section aria-labelledby="footer-brand">
          <img src={logoImmersia} alt="Logo Immersia" className="mb-5 h-12 w-auto" loading="lazy" />
          <h2 id="footer-brand" className="sr-only">
            Immersia
          </h2>
          <p className="max-w-md text-sm leading-7 text-gray-300">
            Franchise de salles VR narratives pensée pour vivre des histoires immersives en solo,
            entre amis ou en équipe.
          </p>
        </section>

        <section aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="mb-4 text-base font-bold text-white">
            Navigation
          </h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <NavLink to="/experiences" className="hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-immersia-primary">
                Catalogue des expériences
              </NavLink>
            </li>
            <li>
              <NavLink to="/evenements" className="hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-immersia-primary">
                Offres groupes
              </NavLink>
            </li>
            <li>
              <NavLink to="/infos-pratiques" className="hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-immersia-primary">
                Tarifs et contact
              </NavLink>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="mb-4 text-base font-bold text-white">
            Contact
          </h2>
          <address className="space-y-3 text-sm not-italic text-gray-300">
            <p className="flex gap-3">
              <MapPin size={18} aria-hidden="true" />
              12 avenue des Lumières, 75011 Paris
            </p>
            <p className="flex gap-3">
              <Phone size={18} aria-hidden="true" />
              <a href="tel:+33100000000" aria-label="Appeler Immersia" className="hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-immersia-primary">
                01 00 00 00 00
              </a>
            </p>
            <p className="flex gap-3">
              <Mail size={18} aria-hidden="true" />
              <a href="mailto:contact@immersia-vr.fr" aria-label="Envoyer un email à Immersia" className="hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-immersia-primary">
                contact@immersia-vr.fr
              </a>
            </p>
          </address>
        </section>
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-xs text-gray-300">
        © 2026 Immersia. Site vitrine conçu avec une attention accessibilité, SEO et sobriété
        numérique.
      </p>
    </footer>
  )
}
