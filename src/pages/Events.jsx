import { BriefcaseBusiness, Cake, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

const offers = [
  {
    icon: BriefcaseBusiness,
    title: 'Team building',
    text: 'Des scénarios coopératifs pour travailler communication, prise de décision et cohésion.',
  },
  {
    icon: Cake,
    title: 'Anniversaires',
    text: 'Une formule clé en main avec briefing, aventure VR et espace convivial après la session.',
  },
  {
    icon: GraduationCap,
    title: 'Groupes scolaires',
    text: 'Des expériences encadrées, adaptées aux publics débutants et aux objectifs pédagogiques.',
  },
]

export default function Events() {
  return (
    <>
      <Seo
        title="Événements VR et team building | Immersia"
        description="Organisez un événement immersif Immersia : team building VR, anniversaire, privatisation de salle et expériences narratives pour groupes."
      />
      <section className="star-field mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="events-title">
        <p className="font-montserrat text-sm font-bold uppercase tracking-[0.25em] text-immersia-primary">
          Événements
        </p>
        <h1 id="events-title" className="mt-3 max-w-3xl font-montserrat text-4xl font-extrabold text-immersia-primary">
          Des expériences immersives pour créer un souvenir commun.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-immersia-neutral">
          Immersia accompagne les groupes avec des formats simples à organiser, accessibles et
          adaptés aux enjeux de cohésion, célébration ou découverte culturelle.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {offers.map((offer) => {
            const Icon = offer.icon

            return (
              <article key={offer.title} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md">
                <Icon className="text-immersia-accent" size={32} aria-hidden="true" />
                <h2 className="mt-5 font-montserrat text-2xl font-extrabold text-immersia-primary">{offer.title}</h2>
                <p className="mt-4 text-sm leading-7 text-immersia-neutral">{offer.text}</p>
              </article>
            )
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-immersia-secondary/20 bg-immersia-secondary/10 p-8 shadow-md">
          <h2 className="font-montserrat text-2xl font-extrabold text-immersia-primary">Demander une privatisation</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-immersia-neutral">
            Notre équipe ajuste le nombre de sessions, le rythme de passage et l’accompagnement
            passage selon la taille du groupe. Les créneaux en journée limitent l’affluence et
            facilitent l’accueil des publics sensibles au bruit.
          </p>
          <Link
            to="/infos-pratiques"
            className="mt-6 inline-flex rounded-full bg-immersia-accent px-6 py-3 text-sm font-bold text-white hover:bg-[#ff6f94] focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
            style={{ color: 'white' }}
            aria-label="Contacter Immersia pour organiser un événement"
          >
            Préparer mon événement
          </Link>
        </div>
      </section>
    </>
  )
}
