# BanaX

**Bana + X, symbole d'innovation.**

🌐 **Site en ligne : [https://banax-portfolio.vercel.app](https://banax-portfolio.vercel.app)** (projet Vercel `banax-portfolio`, équipe AfriRaise).

Site vitrine bilingue (français / anglais) de **Bana Taghue Evrard Jordan**, entrepreneur digital. Il réunit les produits digitaux (Maketou, Chariow) et les prestations de services : sites web, visuels produits, publicité vidéo et automatisation.

## Aperçu

- Design éditorial inspiré de [ambassaexe.vercel.app](https://ambassaexe.vercel.app/), adapté à l'identité bleue de BanaX.
- Thème clair / sombre avec détection du système et mémorisation du choix.
- Bilingue FR / EN sans rechargement, mémorisation de la langue.
- 100 % statique : HTML, CSS et JavaScript natifs, sans dépendance ni traceur.
- Typographies **Clash Display** et **Satoshi** (Fontshare).
- Accessibilité : lien d'évitement, navigation au clavier, labels ARIA, respect de `prefers-reduced-motion`.
- SEO : métadonnées Open Graph / Twitter, données structurées `ProfessionalService`, favicon et image de partage 1200 × 630.

## Structure

```
.
├── index.html          # Page unique (FR par défaut, traductions dans app.js)
├── css/
│   └── styles.css      # Thème, composants, responsive
├── js/
│   └── app.js          # Langue, thème, menu, FAQ, animations
├── assets/
│   ├── portrait.jpg
│   ├── mark-light.png / mark-dark.png
│   ├── favicon.png / apple-touch-icon.png
│   └── og-image.png
└── vercel.json         # En-têtes de sécurité et cache
```

## Lancer en local

Aucun build n'est nécessaire. Depuis le dossier du projet :

```bash
python -m http.server 4173
```

Puis ouvrir <http://localhost:4173>. Un simple double-clic sur `index.html` fonctionne aussi, mais un serveur local est préférable pour tester le chargement des polices et les liens.

## Déployer sur Vercel

Dépôt GitHub : [godzilla21vs/banax-portfolio](https://github.com/godzilla21vs/banax-portfolio). Il est connecté au projet Vercel `banax-portfolio` : chaque `git push` sur `main` déclenche un déploiement automatique.

### Depuis le tableau de bord

1. Pousser le projet sur GitHub.
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt.
3. Laisser le framework sur **Other**, sans commande de build ni dossier de sortie.
4. Déployer.

### Avec la CLI

```bash
npx vercel login
npx vercel --prod
```

Le site est entièrement statique : aucune variable d'environnement n'est requise.

## Liens

- WhatsApp / téléphone : [+237 670 12 22 16](https://wa.me/237670122216)
- E-mail : [jordanbana216@gmail.com](mailto:jordanbana216@gmail.com)
- Facebook : [profil BanaX](https://www.facebook.com/profile.php?id=61593685726398&mibextid=wwXIfr)
- TikTok : [@bana.exe3](https://www.tiktok.com/@bana.exe3)
- Boutique Maketou (Xenesis) : [xenesis.mymaketou.shop](https://xenesis.mymaketou.shop/)
- Boutique Chariow : [axcihjlc.mychariow.co](https://axcihjlc.mychariow.co/)

## Personnalisation rapide

- **Textes et traductions** : bloc `I18N` dans `js/app.js` (clés `fr` et `en`).
- **Couleurs et thèmes** : variables CSS en haut de `css/styles.css`.
- **Image de partage** : remplacer `assets/og-image.png` (1200 × 630).
- **Portrait** : remplacer `assets/portrait.jpg` en conservant un ratio proche de 3:4.

---

© BanaX — Bana Taghue Evrard Jordan. Tous droits réservés.
