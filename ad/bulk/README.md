# Modifications en masse — Google Ads, août 2026

Quatre fichiers à appliquer dans l'ordre. **Rien ne touche ton compte tant que
tu n'as pas cliqué toi-même sur « Apply ».**

## Comment téléverser

`Bulk actions` → `Uploads` → `Upload file` → choisir le fichier →
**`Preview`** → vérifier ce que Google annonce → `Apply`.

L'étape `Preview` est obligatoire : Google te montre ligne par ligne ce qui va
changer. Si un nombre te surprend, n'applique pas et dis-le-moi.

---

## 01 — Mettre 5 mots-clés en pause

`01-pause-keywords.csv`

| Mot-clé | Groupe | Coût | Conv. | Coût/conv. |
|---|---|---|---|---|
| `epoxy garage floor` (exact) | Epoxy Garage EN | 264 $ | 0,33 | **801 $** |
| `epoxy floor coating` (exact) | Epoxy Garage EN | 225 $ | 2 | 112 $ |
| `epoxy garage montreal` (exact) | Epoxy Garage EN | 102 $ | 0 | — |
| `garage floor coating` (exact) | Epoxy Garage EN | 27 $ | 0 | — |
| `polyaspartic floor coating` (exact) | Polyaspartic Floor | 25 $ | 0 | — |

**Total : 644 $ pour 2,33 conversions = 276 $ par conversion**, contre 65 $ en
moyenne sur le compte.

Les versions **en expression** de `epoxy floor coating` (42 $/conv) et
`garage floor coating` (39 $/conv) restent actives — ce sont deux de tes six
meilleurs mots-clés. Seules les variantes exactes, redondantes et plus chères,
sont coupées.

Statut `Paused` et non `Removed` : réversible en un clic si tu changes d'avis.

---

## 02 — Ajouter 6 exclusions

`02-negative-keywords.csv` — **347 $ dépensés, zéro conversion.**

`plancher de garage en epoxy` · `epoxy plancher garage` ·
`garage floor epoxy montreal` · `epoxy rive sud` · `plancher epoxy` ·
`epoxy plancher`

### ⚠ Pourquoi des exclusions EXACTES et pas d'expression

`plancher epoxy garage` t'a rapporté **2 conversions**. Une exclusion
d'expression sur `plancher epoxy` bloquerait ce terme-là aussi.

En exclusion **exacte**, seule la requête mot pour mot est bloquée. C'est pour ça
que la colonne `Criterion Type` dit `Campaign Negative Exact` sur les six lignes.
**Ne la change pas en `Phrase`.**

---

## 03 — Mettre 2 groupes d'annonces en pause

`03-pause-adgroups.csv`

- **`Ad group 1`** — 275 $, 2 conversions, **138 $/conv** (le pire du compte),
  CPC de 7,24 $ (le plus élevé). Ses 50+ mots-clés dupliquent le reste du compte.
- **`Polyaspartic Floor`** — 186 $, 2 conversions, 93 $/conv, taux de clic de
  5,2 % (le plus bas). Les termes anglais « polyaspartic » attirent des curieux,
  pas des acheteurs. Le mot français fonctionne, lui : `polyaspartique garage`
  fait 3 conversions à 42 $ — et il est dans le groupe « Plancher Polyaspartique »,
  qui reste actif.

Pause plutôt que suppression : la suppression est irréversible dans Google Ads.

---

## 04 — Nouvelles annonces

`04-nouvelles-annonces.md` — **à copier-coller à la main**, volontairement.

Une annonce, c'est ta voix devant tes clients. Je préfère que tu la relises avant
qu'elle parte plutôt que de la pousser par fichier. 5 minutes.

---

## Ce que ce dossier NE fait PAS

**Reclasser tes actions de conversion.** Ce n'est pas téléversable — c'est un
réglage manuel, et c'est **le geste le plus rentable de toute la liste** :

`Goals` → `Conversions` → `Settings` → pour **`Click to call`**, régler
`Primary action` sur **`Secondary (observation only)`**.

Laisse `Submit lead form` et `Calls from ads` en principales.

Pourquoi : 53 % de tes « conversions » sont des clics sur un lien `tel:` — pas
des appels connectés. Tant qu'elles comptent comme principales, Google apprend à
te chercher des gens qui cliquent sur des numéros au lieu de gens qui achètent.

---

## Ordre recommandé

1. Le réglage manuel des conversions (5 clics) — **d'abord**, pour que Google
   commence à réapprendre sur le bon signal
2. `01` puis `02` puis `03`
3. `04` — les annonces
4. Attendre une semaine, puis monter le budget de 20 % par semaine tant que le
   coût par formulaire tient sous 150 $

Tes six mots-clés gagnants ont tous **~50 % de volume non capté** et convertissent
sous 55 $. C'est là que le budget libéré doit aller.
