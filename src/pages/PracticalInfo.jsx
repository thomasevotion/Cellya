import { CalendarDays, MapPin, MessageCircle, Wallet } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { pricing } from '../data/experiences.js'

const faq = [
  {
    question: 'Faut-il déjà connaître la réalité virtuelle ?',
    answer:
      'Non. Un briefing accompagne chaque session et les expériences découverte sont pensées pour les débutants.',
  },
  {
    question: 'Le site est-il accessible aux personnes en situation de handicap ?',
    answer:
      'L’accueil prévoit un accompagnement individualisé. Contactez-nous avant la réservation pour adapter le parcours.',
  },
]

export default function PracticalInfo() {
  return (
    <>
      <Seo
        title="Infos pratiques, tarifs et contact | Immersia"
        description="Consultez les tarifs Immersia, horaires, localisation, FAQ et formulaire de contact pour réserver une expérience VR narrative."
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="practical-title">
        <p className="font-montserrat text-sm font-bold uppercase tracking-[0.25em] text-immersia-primary">
          Infos pratiques
        </p>
        <h1 id="practical-title" className="mt-3 max-w-3xl font-montserrat text-4xl font-extrabold text-immersia-primary">
          Réserver, venir et préparer votre session.
        </h1>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          <article className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md">
            <CalendarDays className="text-immersia-accent" aria-hidden="true" />
            <h2 className="mt-4 font-montserrat text-xl font-bold text-immersia-primary">Horaires</h2>
            <p className="mt-3 text-sm leading-7 text-immersia-neutral">
              Lundi & Mardi: fermé.<br></br> Mercredi à vendredi : 14h-19h. <br></br>Samedi et dimanche : 10h-19h.
            </p>
          </article>
          <article className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md">
            <MapPin className="text-immersia-accent" aria-hidden="true" />
            <h2 className="mt-4 font-montserrat text-xl font-bold text-immersia-primary">Localisation</h2>
            <p className="mt-3 text-sm leading-7 text-immersia-neutral">
              25 Rue Professeur Joseph Nicolas, 69008 Lyon. Transports et parking à proximité.
            </p>
          </article>
          <article className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md lg:col-span-2">
            <Wallet className="text-immersia-accent" aria-hidden="true" />
            <h2 className="mt-4 font-montserrat text-xl font-bold text-immersia-primary">Tarifs</h2>
            <dl className="mt-4 grid gap-3">
              {pricing.map((item) => (
                <div key={item.label} className="rounded-2xl bg-gray-50 p-4">
                  <dt className="font-bold text-immersia-primary">{item.label}</dt>
                  <dd className="mt-1 text-sm text-immersia-neutral">
                    {item.price} - {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <section aria-labelledby="faq-title" className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md">
            <h2 id="faq-title" className="font-montserrat text-2xl font-extrabold text-immersia-primary">
              Questions fréquentes
            </h2>
            <div className="mt-6 space-y-4">
              {faq.map((item) => (
                <details key={item.question} className="rounded-2xl bg-gray-50 p-4">
                  <summary className="cursor-pointer font-bold text-immersia-primary focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-immersia-neutral">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="contact-title" className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md">
            <MessageCircle className="text-immersia-accent" aria-hidden="true" />
            <h2 id="contact-title" className="mt-4 font-montserrat text-2xl font-extrabold text-immersia-primary">
              Formulaire de contact
            </h2>
            <form className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold text-immersia-primary">
                Nom
                <input
                  className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-immersia-neutral focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                  type="text"
                  name="name"
                  autoComplete="name"
                  aria-label="Votre nom"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-immersia-primary">
                Email
                <input
                  className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-immersia-neutral focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-label="Votre adresse email"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-immersia-primary">
                Message
                <textarea
                  className="min-h-32 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-immersia-neutral focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                  name="message"
                  aria-label="Votre message"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-immersia-accent px-6 py-3 text-sm font-bold text-white hover:bg-[#ff6f94] focus-visible:ring-2 focus-visible:ring-immersia-secondary focus-visible:ring-offset-2"
                aria-label="Envoyer le formulaire de contact"
              >
                Envoyer la demande
              </button>
            </form>
          </section>
        </div>
      </section>
    </>
  )
}
