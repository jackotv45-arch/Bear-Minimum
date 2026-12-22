# Bear Minimum — projet React

Reconstruction à partir de l’archive Framer fournie. Les 17 pages, les médias, les polices et les modules d’animation compilés sont inclus. Le composant interactif des canettes utilise le moteur React/Framer d’origine.

## Ouvrir le site

Installer Node.js 20.19+ ou 22.12+, puis ouvrir un terminal dans ce dossier et lancer

    node serve.mjs

Ouvrir http://127.0.0.1:4173. La version compilée est déjà dans dist. Le serveur utilise aussi les fichiers de public.

## Développement

    npm install
    npm run dev

Pour produire une nouvelle version compilée, lancer npm run build, puis node serve.mjs.

## Organisation

- src/main.jsx initialise React et charge le moteur Framer local.
- Les fichiers HTML contiennent les pages et leurs styles initiaux.
- public/_external contient les médias et les modules compilés récupérés dans l’archive.
- dist contient la version compilée prête à servir.

Les liens vers les pages archivées chargent leur version locale. Les formulaires affichent un avis de démonstration et nécessitent un service d’envoi pour transmettre des données. Les liens externes restent externes. Certaines requêtes du système de contenu Framer échouent faute de données archivées, ce qui peut affecter des éléments dynamiques des fiches. Deux modules Framer absents de l’archive ont des remplacements locaux minimaux. Le code Framer d’origine est compilé, ses fichiers de conception éditables ne sont pas inclus.

La fidélité visuelle de chaque interaction n’a pas été vérifiée sur tous les navigateurs et formats d’écran.
