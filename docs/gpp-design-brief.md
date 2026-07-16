# GPP — Grands Projets de Planchers inc. · Design brief (Phase 0)

## Design read
Site de conversion B2B pour chargés de projets et entrepreneurs généraux (GC) qui
attribuent des lots de revêtement de sol industriel de 5 000 à 100 000+ pi².
Registre émotionnel : rigueur d'ingénierie, échelle, contrôle. Le visiteur doit
penser « ces gens livrent des chantiers », pas « belle publicité ».

## Concept spine
**Le dossier technique vivant.** Le site se lit comme un dossier de soumission
d'ingénierie (cartouche, filets techniques, annotations mono, coupes de système)
dont le dessin maître s'assemble sous le scroll. Chaque section est une pièce du
dossier : coupe axonométrique, fiches systèmes, cahier de finis, méthode de
travail, formulaire de demande.

## Delivery tier
**cinema** : Lenis (déjà dans le repo) + Framer Motion scroll scrub, hero Tier-1
interactif, chapitres au scroll. Pas de vidéo générée pour l'instant (compte
Higgsfield à 0.8 crédit, hôte git Higgsfield bloqué par la politique réseau de la
session) : le film hero scroll-scrub (A1/A2) sera généré et branché dès que des
crédits seront disponibles. Le mécanisme scrub est déjà en place; on remplacera la
scène vectorielle par les frames du film sans changer l'architecture.

## Locked palette
- Fond calcaire `#F5F5F1` / relief `#EBEBE4` : papier de dossier technique, met en
  valeur les macros de planchers gris.
- Encre `#16191E` (texte) / encre douce `#3E434C` / filets `#D7D7CE`.
- **Accent unique : outremer `#2447C5`** (hover `#1B3697`). Défense : c'est le bleu
  du document d'ingénierie (blueprint) et un pigment classique de revêtement
  industriel; saturation ~69 %, verrouillé page entière.
- Familles bannies évitées : pas de graphite+orange, pas de néon sur fond noir,
  pas de beige+laiton, pas de violet IA. Thème clair unique sur toute la page.

## Locked type
- Display + corps : **Outfit** (grotesk géométrique, 400 à 800) via next/font.
- Données / annotations : **IBM Plex Mono** (héritage ingénierie IBM).
- Pas de serif (marque technique, aucune justification éditoriale).

## Tier-1 technique
**Assemblage axonométrique scroll-scrub du système de plancher** (famille A du
catalogue, exprimée en vecteurs faute de crédits vidéo) : hero épinglé 300vh; à
scroll 0 la coupe est en vue éclatée complète (paint initial complet, capture
d'écran sûre); le scroll comprime les 5 couches (dalle préparée, primaire, couche
structurale, diffusion de flocons/quartz, scellant) jusqu'au plancher fini, puis
une passe de lustre balaie la surface. Lecture mono à droite : nom et épaisseur de
la couche active. Micro-parallaxe curseur (pointer:fine seulement).
Défense : le geste enact le spine, le dessin du dossier s'assemble et devient le
plancher livré. Mobile : pin raccourci (180vh), pas de tilt curseur.
Reduced motion : état assemblé statique, aucun pin.

## Section plan (familles de layout toutes distinctes, zéro répétition consécutive)
1. **Hero** : image-as-canvas épinglé, texte ancré bas-gauche sur champ de dessin.
2. **Bande specs** : strip de métriques oversize (faits produits, mono).
3. **Systèmes** : blocs éditoriaux alternés (4 systèmes, coupes SVG + tables mono).
4. **Secteurs** : rail horizontal, cartes duotone encre sur macros réelles.
5. **Processus** : timeline verticale sticky avec rail de progression.
6. **Finis** : mur d'échantillons réels (AVIF flakes) + panneau macro.
7. **Conformité** : 2 colonnes, engagements + cartouche de dossier.
8. **Soumission** : split pitch/formulaire B2B (le final CTA est cette section).
9. **Footer** : coordonnées, zone desservie.

Ration d'eyebrows : 3 max (Systèmes, Processus, Soumission). Coins : tout carré
(langage plan technique). Ombres quasi nulles, hiérarchie par filets et espaces.

## Asset plan
Crédits Higgsfield indisponibles (0.8). Assets réels possédés par la marque,
réutilisés depuis le site Garage Express : macros de planchers IA 2K
(`/images/after-*.png`, `/images/floor-macro.png`, `/images/garage-bright.png`),
42 échantillons de flocons réels (`/flakes/*.avif`). Identité GPP : monogramme SVG
dessiné (cartouche G·P·P), motif de grille technique CSS, coupes de systèmes SVG.
OG card composée via next/og (1200×630, langage cartouche). À générer plus tard
avec crédits : film hero (Hero Frame First, seedance), plates industrielles
grand format, sting logo.

## CTA inventory (chrome sur mesure, un libellé par intention)
- **« Planifier votre projet »** (intention soumission) : bloc cadré carré, fond
  encre, balayage outremer au hover, flèche technique; nav + hero + section 8.
- **« Explorer les systèmes »** (intention découverte) : lien inline souligné avec
  flèche descendante, hero seulement.
- **« 450 800-1570 »** (intention appel) : mono, soulignement décalé, nav + footer.
- **« Envoyer la demande »** (soumission du formulaire) : bloc pleine largeur avec
  état de progression et confirmation.
