# design_automatisation · Site Marée Sonore

Site du festival fictif **Marée Sonore** (rock & alternatif, Reims, 16–18 juillet 2027), construit à partir :

- du design system Figma « Démo – Design system atomique (Marée Sonore) » (tokens, atomes, molécules, organismes, pages) ;
- du prototype Figma Make (pages, contenus et interactions).

Objectif du dépôt : **mettre à jour le site à partir de prompts**. Le contenu vit dans des fichiers
Markdown/JSON validés, séparés du code : une mise à jour de contenu ne touche jamais aux composants.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/ (valide aussi tout le contenu)
npm run check    # vérification TypeScript + Astro
```

Stack : [Astro](https://astro.build) (site statique) + îlots React pour l'interactif, CSS à base de tokens, déploiement Netlify (`netlify.toml`).

## Où est le contenu ?

| Je veux modifier…                         | Fichier                                   |
| ----------------------------------------- | ----------------------------------------- |
| Un artiste (ajout, horaires, bio, photo)  | `src/content/artistes/<slug>.md`          |
| Les pass et leurs prix                    | `src/content/pass.json`                   |
| La FAQ                                    | `src/content/faq.json`                    |
| Nom, dates, date d'ouverture, menu, footer, newsletter | `src/content/site.json`      |
| Les textes d'une page                     | `src/content/pages/<page>.json`           |
| Une photo d'artiste                       | `src/assets/artistes/` (référencée depuis le `.md`) |

Les schémas qui valident ces fichiers sont dans `src/content.config.ts` (artistes, pass, FAQ) et
`src/lib/contenu.ts` (site et pages). Un champ manquant ou mal formé fait échouer `npm run build`
avec un message qui indique le fichier fautif.

### Ajouter un artiste

Créer `src/content/artistes/mon-groupe.md` (le nom du fichier devient l'URL `/artiste/mon-groupe`) :

```md
---
nom: Mon Groupe
genre: Shoegaze
scene: Scène Lune          # Scène Orage | Scène Lune | Scène Aube
date: 2027-07-17
heure: 21 h 00
image: ../../assets/artistes/mon-groupe.jpg
accroche: Une phrase courte.
enAvant: 2                 # optionnel : position dans la sélection de l'accueil
ecoute: https://…          # optionnel : lien d'écoute
brouillon: false           # optionnel : true pour masquer
---

La biographie, en Markdown.
```

Le jour (« Samedi »), les filtres de la programmation et les artistes similaires sont calculés automatiquement.

## Organisation du code

```
src/
  content/            ← contenu éditable (voir ci-dessus)
  content.config.ts   ← schémas des collections
  lib/contenu.ts      ← schémas site/pages + accès au contenu
  styles/tokens.css   ← variables du design system Figma (clair/sombre)
  styles/atomes.css   ← Bouton, Tag (partagés Astro/React)
  components/
    atomes/           ← Logo, Tag, Bouton, Eyebrow
    molecules/        ← CarteArtiste, CartePass
    organismes/       ← Header, Footer, BarreReservation
    ilots/            ← React : CompteARebours, Billetterie, Newsletter
  layouts/Base.astro
  pages/              ← accueil, programmation, billetterie, infos-pratiques, artiste/[slug], 404
```

La billetterie et la newsletter sont des **simulations** (aucun paiement, aucune inscription réelle).
