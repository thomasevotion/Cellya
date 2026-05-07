# Immersia - Site vitrine VR

Site vitrine React/Vite pour Immersia, franchise de salles de réalité virtuelle narrative.

## Stack

- React avec Vite
- React Router
- Tailwind CSS
- Lucide React

## Lancement

```bash
npm install
npm run dev
```

## Vérifications

```bash
npm run lint
npm run build
```

## Points d'attention

- La charte Immersia est centralisée dans `tailwind.config.js`.
- Les métadonnées SEO sont mises à jour par page avec `src/components/Seo.jsx`.
- Le bouton `Mode sobre` désactive les animations décoratives et la vidéo de fond pour limiter la charge cognitive et énergétique.
- Le logo fourni est utilisé depuis `logo.png`.
