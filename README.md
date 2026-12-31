# Portfolio — Elimane Yassine Seidou

Site personnel d'Elimane Yassine Seidou, doctorant CIFRE en informatique à l'Institut Polytechnique de Paris, en collaboration avec Devoteam. Il présente son parcours, ses expériences, ses publications, ses projets et ses activités de recherche, en français et en anglais.

C'est un site statique : React 19, Vite 8, sans serveur ni base de données. Il est publié sur GitHub Pages.

## Lancer le site en local

Prérequis : Node.js 22.12 ou plus récent (le déploiement utilise Node.js 24).

```bash
cd frontend
npm ci
npm run dev
```

Vite affiche l'adresse locale à ouvrir dans le navigateur.

| Commande | Effet |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run lint` | Vérifie le code avec ESLint |
| `npm run build` | Génère le site dans `frontend/dist` |
| `npm run preview` | Sert localement le site généré |

## Modifier le contenu

Les chemins sont relatifs à `frontend/`.

| Contenu | Fichier |
| --- | --- |
| Parcours, expériences, publications, projets et textes généraux | `src/translations.jsx` |
| Activités | `src/activities.js` |
| Nombre de publications et de citations | `src/researchMetrics.js` |
| Compétences | `src/components/LeftColumn.jsx` |
| Mentions légales et politique de confidentialité | `src/components/LegalNoticeSection.jsx` |
| CV | `public/cv.pdf` |
| Photos et logos | `public/` et `public/logos/` |

Les textes existent en deux versions, `fr` et `en` : toute modification est à reporter dans les deux. Les citations sont saisies à la main et ne se mettent pas à jour automatiquement.

## Déploiement

Chaque push sur la branche `main` déclenche le workflow `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages. Il peut aussi être lancé à la main depuis l'onglet **Actions**.

À la première mise en ligne, choisir **GitHub Actions** comme source dans **Settings → Pages** du dépôt.

## Contact

[elimane.seidou@ip-paris.fr](mailto:elimane.seidou@ip-paris.fr)

© 2026 Elimane Yassine Seidou — Tous droits réservés.
