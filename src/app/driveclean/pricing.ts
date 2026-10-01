export type SurfaceId = 'entree' | 'patio' | 'maison' | 'combo'
export type MaterialId = 'pave' | 'asphalte' | 'beton'
export type SizeId = 's' | 'm' | 'l' | 'xl'
export type PackageId = 'lavage' | 'joints' | 'protection'

export const SURFACES: { id: SurfaceId; label: string; sub: string; featured?: boolean }[] = [
  { id: 'entree', label: 'Entrée de garage', sub: 'Notre spécialité — 9 mandats sur 10', featured: true },
  { id: 'patio', label: 'Patio ou terrasse', sub: 'Pavé, dalles, béton estampé' },
  { id: 'maison', label: 'Revêtement de la maison', sub: 'Soft wash vinyle, brique, aluminium' },
  { id: 'combo', label: 'Entrée + autres surfaces', sub: 'Le meilleur rapport qualité-prix' },
]

export const MATERIALS: { id: MaterialId; label: string; sub: string }[] = [
  { id: 'pave', label: 'Pavé uni', sub: 'Blocs de béton avec joints de sable' },
  { id: 'asphalte', label: 'Asphalte', sub: 'Surface noire coulée' },
  { id: 'beton', label: 'Béton coulé', sub: 'Dalle lisse, balayée ou estampée' },
]

export const SIZES: { id: SizeId; label: string; sub: string; factor: number | null }[] = [
  { id: 's', label: '1 à 2 voitures', sub: 'jusqu\'à 500 pi²', factor: 1 },
  { id: 'm', label: '2 voitures + allée', sub: '500 à 800 pi²', factor: 1.35 },
  { id: 'l', label: 'Double ou en L', sub: '800 à 1 200 pi²', factor: 1.75 },
  { id: 'xl', label: 'Plus de 1 200 pi²', sub: 'Grande propriété, cour de ferme', factor: null },
]

export const TIMINGS: { id: string; label: string; sub: string; badge?: string }[] = [
  { id: 'urgent', label: 'Le plus tôt possible', sub: 'On vous place sur la liste prioritaire', badge: 'Populaire' },
  { id: '2weeks', label: 'D\'ici 2 semaines', sub: 'Vous choisissez la date au téléphone' },
  { id: 'month', label: 'Dans le mois', sub: 'On vous rappelle pour planifier' },
  { id: 'quote', label: 'Je magasine les prix', sub: 'Votre soumission reste valide 60 jours' },
]

export const ADDONS: { id: string; label: string; sub: string; price: number }[] = [
  { id: 'trottoir', label: 'Trottoir + marches d\'entrée', sub: 'Lavage et rejointoiement inclus', price: 89 },
  { id: 'patio', label: 'Patio ou terrasse (≤ 300 pi²)', sub: 'Même passage, même équipe', price: 189 },
  { id: 'softwash', label: 'Revêtement de la maison', sub: 'Soft wash basse pression, 2 étages', price: 349 },
  { id: 'huile', label: 'Traitement des taches d\'huile', sub: 'Dégraissant enzymatique professionnel', price: 79 },
  { id: 'muret', label: 'Muret, bordures et colonnes', sub: 'Jusqu\'à 60 pieds linéaires', price: 129 },
]

type PackageDef = {
  id: PackageId
  name: string
  tagline: string
  base: number
  badge?: string
  highlight?: boolean
  includes: string[]
  guarantee: string
}

const PAVE_PACKAGES: PackageDef[] = [
  {
    id: 'lavage',
    name: 'Lavage',
    tagline: 'On efface 3 ans de noirceur',
    base: 249,
    includes: [
      'Lavage au surface cleaner rotatif (pas de traces de lance)',
      'Désherbage complet des joints',
      'Traitement anti-mousse et anti-algue rémanent',
      'Bordures, seuil de garage et allée piétonne rincés',
      'Sur place environ 3 heures — vous n\'avez rien à faire',
    ],
    guarantee: 'Satisfaction garantie ou on revient',
  },
  {
    id: 'joints',
    name: 'Lavage + joints',
    tagline: 'Le pavé arrête de bouger',
    base: 649,
    badge: 'Le plus choisi',
    highlight: true,
    includes: [
      'Tout ce qu\'il y a dans le forfait Lavage',
      'Extraction des vieux joints contaminés',
      'Sable polymère haute performance rejointoyé à pleine hauteur',
      'Activation à l\'eau et compaction des blocs',
      'Fini les mauvaises herbes et les fourmis pendant 3 à 5 ans',
    ],
    guarantee: 'Garantie 3 ans sur les joints',
  },
  {
    id: 'protection',
    name: 'Protection complète',
    tagline: 'Le sel de déglaçage ne passe plus',
    base: 1249,
    includes: [
      'Tout ce qu\'il y a dans le forfait Lavage + joints',
      'Scellant pénétrant de qualité commerciale, 2 couches',
      'Fini au choix : mat naturel ou wet look',
      'Barrière contre le sel, le calcium, l\'huile et les taches',
      'Retouche gratuite après le premier hiver',
    ],
    guarantee: 'Garantie écrite 4 ans',
  },
]

const HARD_PACKAGES: PackageDef[] = [
  {
    id: 'lavage',
    name: 'Lavage',
    tagline: 'On efface 3 ans de noirceur',
    base: 249,
    includes: [
      'Lavage au surface cleaner rotatif (aucune trace de lance)',
      'Dégraissage des zones de stationnement',
      'Traitement anti-mousse et anti-algue rémanent',
      'Bordures, seuil de garage et allée piétonne rincés',
      'Sur place environ 3 heures — vous n\'avez rien à faire',
    ],
    guarantee: 'Satisfaction garantie ou on revient',
  },
  {
    id: 'joints',
    name: 'Lavage + fissures',
    tagline: 'On arrête l\'eau avant l\'hiver',
    base: 649,
    badge: 'Le plus choisi',
    highlight: true,
    includes: [
      'Tout ce qu\'il y a dans le forfait Lavage',
      'Nettoyage et scellement des fissures de moins de 12 mm',
      'Reprise des joints de dilatation au scellant élastomère',
      'Traitement complet des taches d\'huile',
      'L\'eau ne s\'infiltre plus sous la surface au gel-dégel',
    ],
    guarantee: 'Garantie 3 ans sur les fissures traitées',
  },
  {
    id: 'protection',
    name: 'Protection complète',
    tagline: 'Le sel de déglaçage ne passe plus',
    base: 1249,
    includes: [
      'Tout ce qu\'il y a dans le forfait Lavage + fissures',
      'Scellant pénétrant de qualité commerciale, 2 couches',
      'Fini au choix : mat naturel ou wet look',
      'Barrière contre le sel, le calcium, l\'huile et les taches',
      'Retouche gratuite après le premier hiver',
    ],
    guarantee: 'Garantie écrite 4 ans',
  },
]

export function packagesFor(material: MaterialId) {
  return material === 'pave' ? PAVE_PACKAGES : HARD_PACKAGES
}

export function priceFor(base: number, size: SizeId): number | null {
  const factor = SIZES.find(s => s.id === size)?.factor
  if (!factor) return null
  return Math.round((base * factor) / 10) * 10 - 1
}

export function formatPrice(value: number): string {
  return `${value.toLocaleString('fr-CA').replace(/,/g, ' ')} $`
}
