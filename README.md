# Portfolio — Yohann Cormier

Analyste développeur full stack Java / React, consultant Uppli chez ATS. Grimpeur et coureur.

Site vitrine sur le thème du topo d'escalade et du profil de course : la carrière dessinée comme une voie, les projets comme les voies d'un topo, le parcours comme un profil de dénivelé.

En ligne : https://cormieryohann.github.io/portfolio/

## Stack

Vite et TypeScript, sans framework : environ 10 Ko de JavaScript compressé. Les illustrations sont des SVG générés dans le navigateur, avec un hasard reproductible pour qu'elles restent identiques d'une visite à l'autre.

## Interactions

- **Le mur** : chaque dégaine est une étape de carrière ; on la survole pour le détail, on clique pour aller au projet.
- **Les filtres** : les projets se filtrent par technologie (React, Spring Boot, SAP, IA…). Les technologies soulignées dans « Le matériel » appliquent le filtre directement.
- **Le profil des commits** : à la souris, au doigt ou au clavier (flèches, Début, Fin), on voit pour chaque mois les commits cumulés et les projets en cours.
- Compteurs animés, apparitions au défilement, navigation active, thème clair ou sombre mémorisé, copie de l'e-mail, impression en CV.
- Les animations se coupent quand le système demande moins de mouvement.

## Organisation

```
site/
  index.html        contenu de la page (textes, sections)
  src/
    data.ts           toutes les données typées : projets, compétences, étapes
    svg.ts            outils de dessin : prises, courbes lissées, courbes de niveau
    hero.ts           le mur d'escalade, les courbes de niveau, les illustrations des passions
    projects.ts       cartes des projets, mini-topos et filtres
    skills.ts         compétences, reliées aux filtres
    profile.ts        courbe des commits explorable
    ui.ts             thème, navigation, apparitions, compteurs, contact
    style.css
```

## Développement

```bash
npm install
npm run dev       # serveur local avec rechargement à chaud
npm run build     # vérification TypeScript puis build à la racine (index.html + assets/)
```

## Déploiement

GitHub Pages publie la branche `main` telle quelle (Settings → Pages → Deploy from a branch → `main` / root). Le site construit doit donc être commité :

```bash
npm run build
git add -A && git commit -m "…" && git push
```

`index.html` et `assets/` à la racine sont générés : on modifie uniquement `site/`. Le workflow `.github/workflows/check.yml` échoue si le build commité n'est pas à jour.
