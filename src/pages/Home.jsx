import { ArrowRight, Film, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import logoImmersia from '../../logo.png'
import Seo from '../components/Seo.jsx'
import { featuredExperiences } from '../data/experiences.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const benefits = [
  {
    icon: Film,
    title: 'Un film à vivre',
    text: 'Chaque salle transforme le spectateur en personnage actif d’une histoire immersive.',
  },
  {
    icon: Sparkles,
    title: 'Univers sensoriels',
    text: 'Décors, son spatialisé et réalité virtuelle créent une présence douce et spectaculaire.',
  },
  {
    icon: Users,
    title: 'Accessible en groupe',
    text: 'Des expériences calibrées pour les amis, familles, entreprises et publics débutants.',
  },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const heroExperience = featuredExperiences[0]
  const highlightedExperience = featuredExperiences[1]

  return (
    <>
      <Seo
        title="Immersia | Réalité virtuelle narrative et expériences immersives"
        description="Découvrez Immersia, franchise de salles de réalité virtuelle narrative pour vivre un film de l'intérieur, réserver une aventure VR et organiser un événement immersif."
      />

      <section className="star-field relative isolate overflow-hidden">
        {!reduceMotion && (
          // Vidéo décorative coupée lorsque l'utilisateur active le mode sobre.
          <video
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-95"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Vidéo décorative montrant l'ambiance immersive Immersia"
          >
            <source src={heroExperience.video} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/92 via-white/78 to-white/30" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-b from-transparent to-white" />

        <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-immersia-secondary/30 bg-immersia-secondary/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.28em] text-immersia-secondary">
              Réalité virtuelle narrative
            </p>
            <h1 className="max-w-4xl font-montserrat text-4xl font-extrabold leading-tight text-immersia-primary sm:text-5xl lg:text-6xl">
              Vivez un film de l’intérieur avec Immersia.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-immersia-neutral sm:text-lg">
              Immersia crée des aventures VR cinématographiques où l’histoire, les décors et vos
              décisions se rencontrent pour composer une expérience collective mémorable.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/infos-pratiques"
                style={{ color: 'white' }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-immersia-accent px-7 py-4 text-base font-bold text-white shadow-glow transition hover:bg-[#ff6f94] focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                aria-label="Réserver une session Immersia"
              >
                Réserver
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link
                to="/experiences"
                className="inline-flex items-center justify-center rounded-full border border-immersia-primary px-7 py-4 text-base font-bold text-immersia-primary transition hover:border-immersia-secondary hover:text-immersia-secondary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                aria-label="Découvrir le catalogue des expériences VR Immersia"
              >
                Explorer les expériences
              </Link>
            </div>
          </div>

          <aside
            className="overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-xl"
            aria-labelledby="hero-card-title"
          >
            <video
              className="aspect-video w-full object-cover"
              muted
              loop
              playsInline
              preload="metadata"
              autoPlay={!reduceMotion}
              aria-label={highlightedExperience.mediaLabel}
            >
              <source src={highlightedExperience.video} type="video/mp4" />
            </video>
            <div className="p-6">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-immersia-accent">
                Expérience phare
              </p>
              <h2 id="hero-card-title" className="mt-4 font-montserrat text-2xl font-extrabold text-immersia-primary">
                {highlightedExperience.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-immersia-neutral">
                {highlightedExperience.synopsis}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <dt className="text-xs text-immersia-neutral">Durée</dt>
                  <dd className="mt-1 text-sm font-bold text-immersia-primary">{highlightedExperience.duration}</dd>
                </div>
                <div className="rounded-2xl bg-gray-50 p-4">
                  <dt className="text-xs text-immersia-neutral">Participants</dt>
                  <dd className="mt-1 text-sm font-bold text-immersia-primary">{highlightedExperience.audience}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="concept-title">
        <div className="max-w-3xl">
          <p className="font-montserrat text-sm font-bold uppercase tracking-[0.25em] text-immersia-primary">
            Le concept
          </p>
          <h2 id="concept-title" className="mt-3 font-montserrat text-3xl font-extrabold text-immersia-primary sm:text-4xl">
            Une salle VR pensée comme une scène de cinéma interactive.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon

            return (
              <article key={benefit.title} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md">
                <Icon className="text-immersia-accent" size={30} aria-hidden="true" />
                <h3 className="mt-5 font-montserrat text-xl font-bold text-immersia-primary">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-immersia-neutral">{benefit.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" aria-labelledby="media-title">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="flex min-h-full flex-col justify-between rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
            <div>
              <p className="font-montserrat text-sm font-bold uppercase tracking-[0.25em] text-immersia-accent">
                Immersion en images
              </p>
              <h2 id="media-title" className="mt-3 font-montserrat text-3xl font-extrabold text-immersia-primary">
                Des univers visuels forts, sans quitter la charte Immersia.
              </h2>
              <p className="mt-4 text-sm leading-7 text-immersia-neutral">
                Les médias existants sont intégrés avec sobriété : vidéos visibles, cartes aérées,
                contraste préservé et lecture confortable sur fond clair.
              </p>
            </div>
          </article>

          <div className="grid gap-6 sm:grid-cols-2">
            {featuredExperiences.map((experience) => (
              <article key={experience.title} className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md">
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
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-immersia-secondary">
                    {experience.eyebrow}
                  </p>
                  <h3 className="mt-2 font-montserrat text-lg font-extrabold text-immersia-primary">
                    {experience.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20" aria-labelledby="featured-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-montserrat text-sm font-bold uppercase tracking-[0.25em] text-immersia-primary">
                À l’affiche
              </p>
              <h2 id="featured-title" className="mt-3 font-montserrat text-3xl font-extrabold text-immersia-primary sm:text-4xl">
                Expériences phares
              </h2>
            </div>
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 text-sm font-bold text-immersia-accent hover:text-[#c93d63] focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
              aria-label="Voir toutes les expériences Immersia"
            >
              Voir le catalogue
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {featuredExperiences.map((experience) => (
              <article
                key={experience.title}
                className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md"
              >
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
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-immersia-secondary">
                    {experience.eyebrow}
                  </p>
                  <h3 className="mt-2 font-montserrat text-xl font-extrabold text-immersia-primary">{experience.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-immersia-neutral">{experience.synopsis}</p>
                  <dl className="mt-6 space-y-2 text-sm text-immersia-neutral">
                    <div className="flex justify-between gap-4">
                      <dt>Durée</dt>
                      <dd className="font-bold text-immersia-primary">{experience.duration}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Participants</dt>
                      <dd className="font-bold text-immersia-primary">{experience.audience}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
