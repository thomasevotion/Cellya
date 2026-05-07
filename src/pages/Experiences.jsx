import { Clock, PlayCircle, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { featuredExperiences } from '../data/experiences.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

export default function Experiences() {
  const reduceMotion = useReducedMotion()

  return (
    <>
      <Seo
        title="Expériences VR narratives | Immersia"
        description="Catalogue des aventures VR Immersia : expériences narratives, durée, extraits vidéo et formats de jeu pour réserver une salle de réalité virtuelle immersive."
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="experiences-title">
        <p className="font-montserrat text-sm font-bold uppercase tracking-[0.25em] text-immersia-primary">
          Catalogue VR
        </p>
        <h1 id="experiences-title" className="mt-3 max-w-3xl font-montserrat text-4xl font-extrabold text-immersia-primary">
          Choisissez votre prochaine aventure narrative.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-immersia-neutral">
          Chaque expérience Immersia est conçue comme un récit accessible : une durée maîtrisée,
          des objectifs clairs et une immersion visuelle forte avant même la réservation.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {featuredExperiences.map((experience) => (
            <article
              key={experience.title}
              className="flex min-h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg"
            >
              <div className="relative">
                <video
                  className="aspect-video w-full object-cover"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  autoPlay={!reduceMotion}
                  aria-label={experience.mediaLabel}
                >
                  <source src={experience.video} type="video/mp4" />
                </video>
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-immersia-primary shadow-sm">
                  <PlayCircle size={16} aria-hidden="true" />
                  Extrait vidéo
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-immersia-secondary">
                  {experience.eyebrow}
                </p>
                <h2 className="mt-3 font-montserrat text-2xl font-extrabold text-immersia-primary">
                  {experience.title}
                </h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-immersia-neutral">{experience.synopsis}</p>
                <ul className="mt-5 grid gap-2 text-sm text-immersia-neutral">
                  {experience.details.map((detail) => (
                    <li key={detail} className="rounded-2xl bg-gray-50 px-4 py-3 font-semibold">
                      {detail}
                    </li>
                  ))}
                </ul>
                <dl className="mt-6 grid gap-3 text-sm font-semibold text-immersia-neutral sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-4">
                    <Clock size={18} className="text-immersia-secondary" aria-hidden="true" />
                    <dt className="sr-only">Durée</dt>
                    <dd>{experience.duration}</dd>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-4">
                    <Users size={18} className="text-immersia-secondary" aria-hidden="true" />
                    <dt className="sr-only">Nombre de participants</dt>
                    <dd>{experience.audience}</dd>
                  </div>
                </dl>
                <Link
                  to="/infos-pratiques"
                  className="mt-7 inline-flex justify-center rounded-full bg-immersia-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                  aria-label={`Réserver l'expérience ${experience.title}`}
                  style={{ color: 'white' }}
                >
                  Réserver cette aventure
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
