import { useEffect } from 'react'

export default function Seo({ title, description }) {
  useEffect(() => {
    // Mise à jour simple des métadonnées par page pour améliorer le SEO sans dépendance lourde.
    document.title = title

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }
  }, [title, description])

  return null
}
