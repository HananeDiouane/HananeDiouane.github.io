# hananediouane.com

Site personnel de Hanane Diouane — Éco-conception & AMO environnementale.

Refonte minimaliste blanche et graphique : parcours, formations, huit certifications détaillées, quatre services et contact. Français, anglais et arabe avec lecture de droite à gauche.

## Développement

Installer les dépendances avec `npm ci`, puis lancer `npm run dev`.

`npm run build` prépare le site dans `dist`. `npm run preview` affiche cette version compilée.

## Publication

Le dépôt `HananeDiouane/HananeDiouane.github.io` publie sur **GitHub Pages**. Chaque envoi sur `main` déclenche le workflow `.github/workflows/deploy.yml`.

Le domaine **hananediouane.com** est conservé dans `public/CNAME`. Cloudflare gère le DNS et le proxy. Aucun service Google Cloud n'est utilisé.

## Structure

- `src/App.jsx` : rendu de la page, navigation et changement de langue.
- `src/translations.js` : informations et textes des trois langues.
- `src/index.css`, `src/sections.css` : présentation adaptative.
- `public/architecture.jpg` : photographie d'illustration de [Kimon Maritz sur Unsplash](https://unsplash.com/photos/worms-eye-view-photography-of-concrete-building-mQiZnKwGXW0), sans attribution du bâtiment à Hanane.
- `index.html` : métadonnées et entrée du site.

La mise en page utilise le DOM natif et est compilée par le flux Vite existant. Les descriptions, dates, organismes et liens d'origine sont préservés. Les intitulés personnels ont été adaptés pour ne pas attribuer le titre professionnel d'architecte ; le diplôme reste identifié dans la formation.

## Contact

Le formulaire prépare un email dans l'application du visiteur. Il n'envoie aucun message lui-même et n'affiche pas de fausse confirmation d'envoi. Le lien direct `contact@hananediouane.com` et LinkedIn restent accessibles.

Les notes existantes sur la redirection de l'adresse email sont conservées dans [docs/EMAIL-SETUP.md](docs/EMAIL-SETUP.md).

## Licence

MIT
