# Riz sénégalais : la promesse de 2029 tient-elle la route ?

Enquête de datajournalisme sur la production du riz au Sénégal, les superficies cultivées, les rendements, les prix, les zones de production et les enjeux d'autosuffisance alimentaire.

Cette application Next.js présente les principaux constats issus du traitement des données et met les chiffres en perspective avec les ambitions sénégalaises pour 2029.

## Contenu du site

- État des lieux de la production rizicole
- Évolution des superficies et des rendements
- Cartographie des zones de production
- Témoignages et portraits de producteurs
- Analyse des prix du riz
- Conclusion sur les perspectives d'autosuffisance
- Présentation de l'équipe de réalisation

## Technologies

- Next.js 16
- React 19
- Tailwind CSS 4
- Framer Motion
- Leaflet / React Leaflet
- Plotly / React Plotly

## Installation

Pré-requis : Node.js 20 ou supérieur.

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

```bash
npm run dev    # serveur de développement
npm run build  # build de production
npm run start  # démarrage du build
npm run lint   # analyse du code avec ESLint
```

## Structure principale

```text
app/
├── components/       # Sections et visualisations de l'enquête
├── layout.js         # Mise en page globale
├── page.js           # Assemblage des sections
└── globals.css       # Styles globaux
public/
├── data/             # Jeux de données utilisés par le site
└── images/           # Ressources visuelles
```

## Données et sources

Les données sont analysées dans les fichiers du dépôt, notamment les jeux présents dans `public/data/` et le classeur `Fichier de traitement.xlsm`. Le résumé journalistique de l'enquête est disponible dans `Resume_enquete_riz_senegal.docx`.

## Équipe

- **Jonathan David Manga** — Élève Ingénieur Statisticien Économiste, analyse des données
- **Rebecca Kane** — Journaliste au CESTI, rédaction
