# Consignes pour les agents

Ce dépôt est le site Marée Sonore, mis à jour à partir de prompts. Langue : français.

- Une demande de contenu (artiste, horaires, prix, FAQ, textes) se traite **uniquement** dans `src/content/` (et `src/assets/` pour les images). Ne pas modifier les composants pour du contenu.
- Respecter les schémas de `src/content.config.ts` et `src/lib/contenu.ts`. Ajouter un champ = mettre à jour le schéma et le composant qui l'affiche.
- Styles : utiliser les variables de `src/styles/tokens.css` (issues du design system Figma), jamais de couleur ou d'espacement en dur.
- Typographie française : apostrophe typographique ’, espace avant « h » dans les horaires (« 20 h 30 »).
- Avant de proposer une PR : `npm run check` et `npm run build` doivent passer.
