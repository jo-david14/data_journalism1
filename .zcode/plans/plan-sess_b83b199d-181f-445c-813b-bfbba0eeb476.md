Créer une page de garde éditoriale et sobre, contenant uniquement la question de l'article, avant le carrousel.

## Modifications

### 1. Nouveau composant `app/components/Couverture.js`
- Section plein écran (`min-h-[100svh]`) sur fond papier/blanc (cohérent avec le reste du site), contenu centré verticalement et horizontalement.
- Un seul élément : la question de l'article en `<h1>` — « Le marché sénégalais du riz, vers une autonomie réussie ? » — en Times New Roman (font-serif du thème), très grand (≈ 40 px mobile jusqu'à ~72 px desktop), encre foncée, interlignage aéré, largeur de lecture limitée (max-w-5xl).
- Aucun autre élément : pas de kicker, pas de signature, pas de chiffre, pas de flèche — juste la question, avec éventuellement un espacement typographique soigné (espace fine avant le « ? » à la française).
- Composant serveur simple (pas de "use client", pas d'animation obligatoire) ; si un fade-in discret est souhaité, réutiliser le composant `Reveal` existant.

### 2. `app/page.js`
- Importer `Couverture` et l'insérer en tout premier, avant `<Hero />`.

## Résultat
Ordre de la page : **Couverture (la question seule)** → carrousel Hero (4 slides) → scrollytelling → transition 2029 → corps de l'article. Rien d'autre n'est modifié.