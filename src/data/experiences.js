import abyssVideo from '../../vidéo immersia.mp4'
import universeVideo from '../../Teaser Echo_Univers FHD 1080x1920 _HR avec texte_fr_ecran de fin_stéréo_05032025.mp4'

export const featuredExperiences = [
  {
    title: "L'appel des abysses",
    eyebrow: 'Exploration sous-marine',
    synopsis:
      'Descendez au cœur des profondeurs inexplorées, là où la lumière disparaît et où les créatures bioluminescentes révèlent un monde silencieux, fragile et fascinant.',
    details: ['Créatures bioluminescentes', 'Forêts de coraux noirs', 'Fosses océaniques vertigineuses'],
    duration: '40 min',
    audience: '2 à 4 personnes',
    video: abyssVideo,
    mediaLabel: "Extrait vidéo de l'expérience L'appel des abysses",
  },
  {
    title: "L'écho de l'univers",
    eyebrow: 'Odyssée cosmique',
    synopsis:
      "Embarquez pour un voyage au-delà de l'imaginable : exoplanètes, nébuleuses et mystères cosmiques deviennent le décor d'une aventure VR narrative à vivre ensemble.",
    details: ['Nébuleuses immersives', 'Exoplanètes lointaines', 'Voyage familial ou entre amis'],
    duration: '40 min',
    audience: '3 à 5 personnes',
    video: universeVideo,
    mediaLabel: "Teaser vidéo de l'expérience L'écho de l'univers",
  },
]

export const pricing = [
  { label: 'Session découverte', price: '24 €', detail: '35 minutes par personne' },
  { label: 'Aventure premium', price: '36 €', detail: '55 minutes par personne' },
  { label: 'Privatisation groupe', price: 'Sur devis', detail: 'Entreprises, écoles et associations' },
]
