# DESIGN.md — ROLLA

Système visuel du site, établi lors de la refonte guidée par les skills
taste-skill, impeccable, unslop et celles d’Emil Kowalski. Le contenu factuel
(textes, médias, références) vit dans `src/i18n/dictionaries/` et
`src/content/` ; ce fichier décrit seulement la forme.

## Direction

- **Ce que c’est** : ROLLA, DJ et trompettiste basé à Lyon, engagé pour des
  clubs, des marques, des soirées privées et des mariages.
- **Caractère** : cuivré, nocturne, direct.
- **Monde** : la scène de nuit et le laiton de la trompette. Fond noir de
  scène, texte ivoire, une seule couleur : le laiton.
- **Moments** (là où la page se permet le mouvement et la richesse) :
  1. le hero : le logo DJ ROLLA pleine largeur, ROLLA détouré devant ;
  2. « Le live » : la vidéo trompette synchronisée au défilement ;
  3. « Photos en live » : la galerie horizontale.
  Tout le reste est calme.
- **Signature** : le laiton marque ce qui est live, et seulement ça
  (« La trompette », « DJ et trompette », le titre des avis). Jamais en
  décoration.

## Couleurs

| Rôle | Valeur |
| --- | --- |
| Fond | `noir` #0B0B0B |
| Surface surélevée (cartes, champs) | `raised` #161513 |
| Anthracite (fonds d’image) | #252525 |
| Texte principal | `ivory` #F5F2EB |
| Texte secondaire | ivory à 75 % |
| Texte discret (méta) | ivory à 55–60 % |
| Accent unique | `champagne` (laiton) #C6AD86 |
| Filets | ivory à 8 % |

Pas de dégradé de couleur, de halo, de lueur ni de grain. Les seuls dégradés
sont du noir vers le transparent, pour la lisibilité du texte sur image.

## Typographie

- **Titres** : Libre Caslon Display, 400, casse normale, interlettrage
  −0,015 em, `text-wrap: balance` (utilitaire `display`). C’est la famille du
  logo : même contraste, même J descendant.
- **Texte et interface** : Archivo 400/500. Libellés, boutons, navigation :
  15 px, 500, casse normale (utilitaire `label`). Aucun libellé en capitales
  espacées, aucun sur-titre au-dessus des titres, aucun numéro de section.
- Corps 16–18 px, interlignage 1,6, mesure ≤ 65 caractères.
- Le mot-symbole « ROLLA » de l’en-tête reprend l’espacement du logo.

## Espaces et mise en page

- Grille de 4 px. Bords de page 20 / 32 / 48 px, largeur maxi 1 680 px.
- Sections : 96 px de marge verticale (128 px sur ordinateur), filet en haut.
  Une section tient en un ou deux écrans.
- Titres de section : 44 px mobile, jusqu’à 68 px sur ordinateur.
- Coins droits partout (le logo est à empattements nets) ; seules les pastilles
  d’icône sont rondes.

## Mouvement

- Courbe unique pour l’interface : `--ease-out` cubic-bezier(0.23, 1, 0.32, 1).
- Survol 150–200 ms (couleur, filet, flèche qui glisse de 2 px, photo à
  1,03 dans son cadre, carte-lien qui monte de 2 px). Pression : `scale(0.97)`
  (utilitaire `pressable`). Le survol n’existe que sur les appareils à souris.
- Une seule entrée au chargement (hero), puis rien ne bouge avec le
  défilement en dehors des deux moments épinglés. Pas d’apparition au
  défilement, pas de parallaxe, pas de défilement lissé, pas de boucle
  décorative.
- Menu mobile : fondu et montée de 8 px, 320 ms, décalage de 40 ms.
- Animations réduites : tout est statique et visible ; les moments deviennent
  des mises en page fixes.

## Surfaces du navigateur

Sélection en laiton, curseur de saisie en laiton, anneau de focus laiton
2 px décalé de 3 px, barre de défilement ivoire à 22 %, soulignés décalés de
0,22 em, chiffres tabulaires là où ils se comparent.

## Refus

Sur-titres et numéros de section ; capitales espacées ; titres en slogans,
en questions ou en « quand X rencontre Y » ; dégradés de couleur, halos,
grain, verre décoratif ; glyphes Unicode à la place d’icônes (les icônes sont
des SVG tracés, 16 px, trait 1,5) ; légendes sous les photos ; filtres sur les
photos ; apparitions au défilement et parallaxe.
