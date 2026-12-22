# Bear Minimum

Site statique Bear Minimum reconstruit à partir de l’archive Framer fournie. Les 18 pages, les médias, les polices et les modules d’animation compilés sont inclus. Le composant interactif des canettes utilise le moteur React/Framer local.

Aucune dépendance Lovable n’est utilisée.

## Installer et développer

Utiliser Node.js 20.19+ ou 22.12+, puis lancer :

    npm install
    npm run dev

Le serveur de développement accepte les adresses propres comme `/shop`, `/cafe`, `/contact` et `/legal/privacy-policy`.

## Produire et ouvrir la version compilée

    npm run build
    npm start

Ouvrir http://127.0.0.1:4173. Le dossier `dist` est généré par la commande de build ; il n’est pas inclus dans le ZIP source.

## Déployer sur Vercel

Importer le dossier avec Vite comme framework et `npm run build` comme commande de build. Le dossier de sortie est `dist`. Le fichier `vercel.json` déclare les routes propres de toutes les pages, y compris `/shop`, et Vercel utilise automatiquement `404.html` pour les adresses inconnues.

## Organisation

- `src/main.jsx` initialise React et charge le moteur Framer local.
- Les fichiers HTML contiennent les pages et leurs styles initiaux.
- `public/_external` contient les médias et les modules compilés récupérés dans l’archive.
- `pages.json` liste toutes les entrées de build.

Les formulaires affichent encore un avis de démonstration : aucun service d’envoi ni paiement n’était fourni dans l’archive. Les liens externes restent externes. Certaines requêtes du système de contenu Framer peuvent échouer faute de données archivées. Le code Framer d’origine est compilé ; ses fichiers de conception éditables ne sont pas inclus.
