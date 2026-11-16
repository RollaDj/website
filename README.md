# ROLLA — nouveau site officiel

Site de **ROLLA**, DJ et trompettiste basé à Lyon. Site d’artiste bilingue
FR / EN : noir d’encre, ivoire chaud, le laiton de la trompette pour ce qui
est joué en direct, et une touche de bleu nuit pour Maison Bélier.

> Le site actuel **rolladj.com** n’est pas modifié. Ses fichiers (`index.html`,
> `og-image (2).jpg`) restent à la racine du dépôt à titre de référence, ne
> sont pas servis par cette application et ne sont pas envoyés sur Vercel
> (`.vercelignore`).

## Démarrer

Prérequis : Node.js 22 (voir `.nvmrc`).

```bash
npm install
npm run dev            # http://localhost:3000 → /fr ou /en
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | développement |
| `npm run build` / `npm run start` | build et serveur de production |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `./scripts/prepare-media.sh …` | préparation des vidéos (voir plus bas) |

## Stack

- **Next.js 16** (App Router, Cache Components, Turbopack) + **TypeScript**
- **Tailwind CSS 4** — thème dans `src/app/globals.css`
- **Aucune bibliothèque d’animation** : l’entrée du hero et le menu sont en
  CSS, la séquence au défilement tient en un écouteur de défilement passif
  (`src/components/home/live.tsx`). Le JavaScript côté navigateur se limite à
  React et à cinq petits îlots : hero vidéo, séquence, fenêtre vidéo,
  formulaire, en-tête.
- Titres en **Libre Caslon Display** (la famille du logo), textes en
  **Archivo**, auto-hébergés via `next/font` (jeu latin)
- Système visuel documenté dans **`DESIGN.md`**
- Cible de déploiement : **Vercel**

## Pages

| Page | FR | EN |
| --- | --- | --- |
| Accueil | `/fr` | `/en` |
| Mariages | `/fr/mariage` | `/en/weddings` |
| Mentions légales & confidentialité | `/fr/mentions-legales` | `/en/legal-notice` |

L’accueil tient en cinq temps :

1. **Intro** (`#top`) — ROLLA détouré devant son logo, « ROLLA — DJ &
   trompette live », une vignette de lui aux platines, deux actions.
2. **Le live** (`#live`) — la trompette en gros plan, ROLLA derrière les
   platines, la salle ; un extrait de 30 s à regarder avec le son, à la demande.
3. **Événements** (`#events`) — mariages, événements d’entreprise, soirées
   privées, clubs et programmation ; du cocktail au dancefloor ; trois
   formats ; Maison Bélier ; références.
4. **Parcours** (`#story`) — une photo et le récit de ROLLA, à la première
   personne.
5. **Contact** (`#contact`) — formulaire court, e-mail et Instagram.

## Où modifier quoi (sans toucher aux composants)

| Quoi | Fichier |
| --- | --- |
| **Tous les textes** (menus, boutons, formulaires, métadonnées SEO) | `src/i18n/dictionaries/fr.ts` et `en.ts` |
| **Vidéos et photos**, et l’emplacement de la photo d’enfance | `src/content/media.ts` |
| E-mail, réseaux sociaux, styles joués, **références** | `src/content/site.ts` |
| Avis (page Mariages) | `src/content/testimonials.ts` |
| Adresses des pages dans chaque langue | `src/i18n/routes.ts` |

`en.ts` est typé à partir de `fr.ts` : une traduction manquante fait échouer
`npm run typecheck`.

## Contenus : d’où vient chaque information

Rien n’est inventé. Les textes s’appuient sur trois sources fournies :

- le **Press Kit 2026** (formats, prestations, styles, références, « Lyon ·
  France · Europe », « mixe depuis 2010 », « originaire du Nord de la France ») ;
- le **Winter 2027 Press Kit** (progression du set, du cocktail au dancefloor ;
  français et anglais) ;
- le **site actuel** (Amiens, installation à Lyon en 2022, reprise de la
  trompette en 2025, avis Mariages.net) et le **brief** (famille de
  musiciens, conservatoire, Maison Bélier cofondée avec Elisa).

**Références** (`src/content/site.ts`) : la liste du press kit 2026, dans ses
trois groupes. Chaque référence peut recevoir un `role` (ce que ROLLA y a
fait), affiché à côté du nom ; seul le warm-up de Mosimann est renseigné, car
c’est le seul rôle que le press kit précise. « Warm-up Mosimann » et
« Courchevel » y sont deux lignes distinctes : elles le restent ici, tant que
le lien entre les deux n’est pas confirmé.

## Médias

Tous les médias sont de vrais médias de ROLLA (dossier Drive « website »).
Aucune image générée, aucune vidéo fictive.

| Emplacement | Média | Fichiers |
| --- | --- | --- |
| Intro | ROLLA **détouré** (fond transparent), montage de `5.mp4` + `4.mp4` | `public/media/hero/` |
| Intro, vignette | ROLLA aux platines | `src/assets/photos/rolla-platines-fenetres.jpg` |
| Le live, séquence | Plans de `ROLLA_reel_v2.mp4` : pistons de la trompette → platines → piste de danse | `public/media/live/sequence.mp4`, `montage-mobile.mp4`, `chapter-1…3.jpg` |
| Le live, extrait avec le son | `ROLLA_reel_v2.mp4` entier (30 s) | `public/media/live/reel*.mp4` |
| Événements | Une photo par contexte, photo de ROLLA et Elisa, bandeau plein cadre | `src/assets/photos/` |
| Maison Bélier | `maisonbelier.mp4` (47 s), avec le son à la demande | `public/media/maison-belier/` |
| Parcours | Portrait | `src/assets/photos/rolla-tapis-rouge.jpg` |
| Parcours, **photo d’enfance** | **Emplacement réservé** : `childhoodPhoto = null` dans `src/content/media.ts` | à fournir |
| Page Mariages | En-tête, trois photos, le film de 30 s | idem |

**Emplacement réservé.** Tant que `childhoodPhoto` vaut `null`, un cadre en
pointillés le signale dans la section Parcours pendant la préparation du
site ; il disparaît de lui-même dès que le site est ouvert à l’indexation
(`ALLOW_INDEXING=true`). Pour ajouter la photo : la déposer dans
`src/assets/photos/`, l’importer dans `media.ts` et remplacer `null`.

**Bande-son.** L’extrait de 30 s et la présentation Maison Bélier sont
diffusés avec leur bande-son d’origine. Vérifier que les droits de la
musique couvrent une diffusion sur le site.

### Logo

Le logo DJ ROLLA (fichier fourni : `src/assets/brand/logo-dj-rolla-source.png`)
a été vectorisé. Le SVG est identique à l’original à 99,5 %, et reste net à
toute taille.

- `public/brand/logo-dj-rolla.svg` : fichier autonome, ivoire `#F2E7D6`.
- `src/components/ui/logo-dj-rolla.tsx` : composant React en `currentColor`.
  Le « DJ » et chaque lettre de « ROLLA » sont des éléments séparés, ce qui
  permet de les animer.

### Intro : ROLLA détouré devant son logo

ROLLA apparaît en grand, sans fond, **devant** le logo DJ ROLLA qui occupe
toute la largeur de la page. Sur ordinateur le logo est plus haut que
l’écran : le bas du D et du J passe sous le texte, dans le dégradé sombre.

- **Détourage** : [Robust Video Matting](https://github.com/PeterL1n/RobustVideoMatting)
  (ResNet-50), image par image. À l’intérieur de la silhouette, ce sont les
  couleurs d’origine.
- **Format** : vidéo H.264 « côte à côte » (couleur à gauche, transparence à
  droite) recomposée en WebGL par `src/components/ui/cutout-video.tsx`
  (Safari et iPhone compris).
- **Chargement** : l’image détourée est dans le HTML (720 px de large sur
  téléphone, 1080 px sinon) et s’affiche tout de suite. La vidéo n’est
  demandée qu’une fois la page chargée.
- **Garde-fou** : le coût de rendu des premières images est mesuré. S’il
  dépasse 12 ms par image (pas d’accélération graphique, appareil modeste),
  la vidéo est abandonnée avant d’avoir été montrée et l’image fixe prend sa
  place. Même repli si les animations sont réduites ou si l’économie de
  données est activée.

### Photos

Les photos viennent du dossier Drive « Photos ». Elles sont exportées dans
`src/assets/photos/` en sRGB, **sans métadonnées** (les coordonnées GPS sont
retirées), aux proportions d’origine. Next.js sert des versions AVIF/WebP à
la bonne taille. Elles sont montrées dans leurs proportions d’origine, sans
filtre ; seul le bandeau plein cadre est recadré. Les textes alternatifs ne
décrivent que ce que montre la photo : aucun lieu, client ou invité n’est
nommé. L’image générée du dossier (« ChatGPT Image… ») n’est pas utilisée.

Pour changer une photo : remplacer le fichier dans `src/assets/photos/` (ou
en ajouter un et l’importer), puis ajuster l’entrée correspondante dans
`src/content/media.ts` (texte alternatif FR/EN, `focus` pour le cadrage).

### Préparer les vidéos

```bash
# Séquence « Le live » : trois chapitres (trompette ; platines ; salle),
# chaque plan « début-fin » en secondes dans le film source
./scripts/prepare-media.sh sequence ROLLA_reel_v2.mp4 \
  "0.96-1.88,8.56-9.52,20.00-20.48;14.28-15.24,20.96-21.88;3.80-6.64,16.20-17.12"

# Extrait à regarder avec le son : <vidéo> <dossier/nom> <instant de l’affiche> [largeur] [crf]
./scripts/prepare-media.sh clip ROLLA_reel_v2.mp4 live/reel 12.8 720 28
./scripts/prepare-media.sh clip maisonbelier.mp4 maison-belier/presentation 7.1 540 29
```

Le script (ffmpeg) respecte les proportions et la cadence d’origine et
n’agrandit jamais. `sequence` produit la vidéo de la séquence (une image-clé
toutes les 4 images, sans son, pour un positionnement image par image), le
montage léger pour téléphone, l’affiche et une image fixe par chapitre ; il
affiche les repères (`cues`) à reporter dans `liveSequence`
(`src/content/media.ts`). `clip` produit la version ordinateur, la version
téléphone (480 px) et l’affiche.

## « Le live » : la séquence pilotée par le défilement

Composant : `src/components/home/live.tsx`. Un seul balisage, trois
présentations :

- **Ordinateur** (écran large en paysage, souris ou pavé tactile, animations
  autorisées, pas d’économie de données) : la section reste à l’écran pendant
  trois hauteurs d’écran (`position: sticky`) et la position de défilement
  donne l’image affichée et le temps en cours. Le défilement reste natif : on
  avance, on recule, on passe à son rythme. La vidéo (5,4 Mo) n’est
  téléchargée que lorsque la section entre à l’écran ; le texte n’en dépend
  jamais.
- **Téléphone et tablette** : une image de couverture, puis le même montage,
  léger (0,9 Mo), en boucle muette, chargé et lu seulement quand il est à
  l’écran.
- **Animations réduites ou économie de données** : image fixe et les trois
  temps illustrés ; aucune vidéo n’est téléchargée.

La décision est prise avant le premier affichage (classe `seq` posée sur
`<html>` par un script en ligne, variante `seq:` dans `globals.css`) : la mise
en page ne change jamais après coup.

**Le son ne démarre jamais seul.** La séquence et le montage sont muets.
L’extrait de 30 s et la présentation Maison Bélier s’ouvrent dans une fenêtre
(`src/components/ui/clip.tsx`) et ne sont téléchargés qu’au clic sur
« Regarder… avec le son » ; Échap ou « Fermer » arrête la lecture.

## Formulaire de contact

- Champs : nom, e-mail, type d’événement, date, lieu, message. Validation dans
  le navigateur et sur le serveur, avec les mêmes règles (`src/lib/contact.ts`).
- Envoi par une Server Action (`src/app/actions/contact.ts`) via l’API
  [Resend](https://resend.com). La réponse part directement à l’adresse du
  visiteur (`reply_to`).
- Antispam : champ piège invisible, durée minimale de saisie mesurée dans le
  navigateur, limite de 5 envois par 10 minutes et par IP.
- **Sans configuration**, le formulaire n’affiche aucune fausse confirmation :
  il indique que l’envoi n’a pas eu lieu et propose l’e-mail direct.

Pour l’activer :

1. Créer un compte Resend.
2. Vérifier le domaine `rolladj.com`.
3. Définir `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL`
   (voir `.env.example`).

## Bilingue & SEO

- URL distinctes `/fr` et `/en`, avec des adresses traduites, des balises
  `hreflang` (fr, en, x-default) et un `sitemap.xml` qui inclut les
  alternatives de langue.
- Sélecteur FR / EN : il ouvre **la même page** dans l’autre langue, garde la
  section en cours et mémorise le choix (cookie `NEXT_LOCALE`).
- `/` redirige selon, dans l’ordre : le choix mémorisé, la langue du
  navigateur, puis le français par défaut.
- Titres et descriptions propres à chaque page et à chaque langue, autour de
  « ROLLA, DJ et trompettiste à Lyon », des mariages et des événements
  d’entreprise. Données structurées : `WebSite` + `MusicGroup` sur l’accueil
  (nom, ville, styles, zone d’activité, profils officiels), `Service` sur la
  page Mariages.
- Redirections depuis d’anciennes adresses : `/index.html`, `/mariage`,
  `/weddings`, `/contact`… (`next.config.ts`). Les ancres de l’ancien site
  (`#about`, `#services`, `#gallery`, `#testimonials`, `#trusted`,
  `#contact`) existent toujours et mènent aux nouvelles sections.
- Une page dans la mauvaise langue (`/fr/weddings`) redirige vers la bonne
  adresse ; une adresse inconnue renvoie une vraie erreur 404 (`src/proxy.ts`).
- Aucun outil de mesure d’audience n’est installé, donc aucun bandeau de
  consentement : le seul cookie est celui de la langue.

## Accessibilité

- Contrastes : tout le texte sur fond uni est à 4,5:1 au moins.
- Clavier : lien d’évitement, ordre logique, anneau de focus en laiton,
  en-tête qui réapparaît dès qu’un de ses liens a le focus, menu et fenêtres
  vidéo refermables par Échap, focus rendu au bouton d’origine.
- Cibles tactiles de 44 px ; un seul `h1` par page ; niveaux de titres
  continus ; textes alternatifs sur toutes les images.
- Ce que montre la vidéo est aussi écrit : les trois temps du live sont du
  texte, et chaque vidéo a un texte alternatif.

## Déploiement sur Vercel

1. Sur [vercel.com/new](https://vercel.com/new), importer ce dépôt :
   Next.js est détecté automatiquement.
2. Définir les variables d’environnement de `.env.example`, en gardant
   `ALLOW_INDEXING=false`. Les pages sont alors en `noindex` et `robots.txt`
   bloque l’indexation, pour ne pas concurrencer rolladj.com.
3. Chaque push crée un déploiement de prévisualisation.

**Le domaine rolladj.com n’est pas touché.** Le jour de la bascule, et
seulement avec votre accord :

1. Ajouter le domaine dans Vercel → Domains.
2. Passer `ALLOW_INDEXING=true` et
   `NEXT_PUBLIC_SITE_URL=https://www.rolladj.com`, puis redéployer.

## À compléter avant la mise en ligne

- [ ] Photo d’enfance (emplacement `childhoodPhoto`)
- [ ] Références : rôle de ROLLA pour chaque nom, et lien Mosimann / Courchevel
- [ ] Droits de la bande-son des deux vidéos diffusées avec le son
- [ ] Adresse du site de Maison Bélier, s’il y en a une à lier
- [ ] Mentions légales : éditeur, SIRET, adresse, directeur de publication
- [ ] Configuration Resend (formulaire) : trois variables d’environnement
- [ ] Relecture des textes FR / EN (le Parcours est à la première personne)
