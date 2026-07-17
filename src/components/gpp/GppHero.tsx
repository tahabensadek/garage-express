'use client'

import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue,
} from 'framer-motion'
import { CtaPlanifier, CtaExplorer } from './GppCta'

// Géométrie axonométrique : face supérieure en losange + extrusion.
const CX = 430
const W = 250
const H = 125

type Layer = {
  name: string
  spec: string
  cy: number
  t: number
  top: string
  left: string
  right: string
  explode: number
  window: [number, number]
}

// Couches du système, de la dalle au scellant. `cy` = position assemblée,
// `explode` = décalage vertical en vue éclatée, `window` = fenêtre de scroll
// pendant laquelle la couche descend se poser.
const LAYERS: Layer[] = [
  {
    name: 'DALLE PRÉPARÉE',
    spec: 'grenaillage · profil CSP 3-5',
    cy: 458, t: 46,
    top: '#C9C9C1', left: 'url(#gpp-hatch)', right: '#B8B8B0',
    explode: 0, window: [0, 0.05],
  },
  {
    name: 'PRIMAIRE ÉPOXY',
    spec: 'pénétrant · 6 à 8 mils',
    cy: 448, t: 10,
    top: '#AEBCEC', left: '#8FA0DC', right: '#9FAFE4',
    explode: 60, window: [0.14, 0.46],
  },
  {
    name: 'COUCHE STRUCTURALE',
    spec: 'époxy 100 % solides · 12 à 20 mils',
    cy: 432, t: 16,
    top: '#2447C5', left: '#1B3697', right: '#2040B0',
    explode: 120, window: [0.25, 0.57],
  },
  {
    name: 'DIFFUSION FLOCONS / QUARTZ',
    spec: 'antidérapant calibré',
    cy: 420, t: 12,
    top: 'url(#gpp-flakes)', left: '#3E434C', right: '#4A4F58',
    explode: 185, window: [0.36, 0.68],
  },
  {
    name: 'SCELLANT HAUTE RÉSISTANCE',
    spec: 'polyaspartique UV · 3 à 5 mils',
    cy: 410, t: 10,
    top: '#E4E5DE', left: '#C8C9C2', right: '#D5D6CF',
    explode: 250, window: [0.47, 0.79],
  },
]

function slabPaths(cy: number, t: number) {
  return {
    top: `M${CX} ${cy - H} L${CX + W} ${cy} L${CX} ${cy + H} L${CX - W} ${cy} Z`,
    left: `M${CX - W} ${cy} L${CX} ${cy + H} L${CX} ${cy + H + t} L${CX - W} ${cy + t} Z`,
    right: `M${CX + W} ${cy} L${CX} ${cy + H} L${CX} ${cy + H + t} L${CX + W} ${cy + t} Z`,
  }
}

function SlabGroup({ layer, progress }: { layer: Layer; progress: MotionValue<number> }) {
  const y = useTransform(progress, layer.window, [-layer.explode, 0])
  // L'annotation s'estompe pendant que sa couche descend (visible au paint
  // initial, donc sans risque pour la capture pleine page)
  const labelOpacity = useTransform(
    progress,
    layer.explode === 0 ? [0, 0.7] : layer.window,
    [1, 0]
  )
  const paths = slabPaths(layer.cy, layer.t)
  return (
    <motion.g style={{ y }}>
      <path d={paths.left} fill={layer.left} />
      <path d={paths.right} fill={layer.right} />
      <path d={paths.top} fill={layer.top} stroke="#16191E" strokeOpacity="0.14" strokeWidth="1" />
      <motion.g className="hidden lg:block" style={{ opacity: labelOpacity }}>
        <line
          x1={CX + W + 8} y1={layer.cy} x2={CX + W + 34} y2={layer.cy}
          stroke="#8E9088" strokeWidth="1"
        />
        <text
          x={CX + W + 40} y={layer.cy + 4}
          className="font-gpp-mono" fontSize="11" letterSpacing="0.08em" fill="#16191E"
        >
          {layer.name}
        </text>
        <text
          x={CX + W + 40} y={layer.cy + 19}
          className="font-gpp-mono" fontSize="10" letterSpacing="0.04em" fill="#3E434C"
        >
          {layer.spec}
        </text>
      </motion.g>
    </motion.g>
  )
}

const READOUT_FINAL = 'SYSTÈME COMPLET · PRÊT POUR LE TRAFIC'

function readoutFor(p: number) {
  if (p >= 0.79) return READOUT_FINAL
  for (let i = LAYERS.length - 1; i >= 1; i--) {
    if (p >= LAYERS[i].window[0]) return `APPLICATION · ${LAYERS[i].name}`
  }
  return 'VUE ÉCLATÉE DU SYSTÈME'
}

export default function GppHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  const staticProgress = useMotionValue(1)
  const progress = reduce ? staticProgress : scrollYProgress

  const [readout, setReadout] = useState(
    reduce ? READOUT_FINAL : 'VUE ÉCLATÉE DU SYSTÈME'
  )
  useMotionValueEvent(progress, 'change', (v) => {
    const next = readoutFor(v)
    setReadout((prev) => (prev === next ? prev : next))
  })

  // Balayage de lustre sur la face du scellant une fois le système assemblé.
  const sheenX = useTransform(progress, [0.82, 0.96], [-560, 560])

  // Micro-parallaxe curseur (pointer fine seulement, désactivée reduced motion).
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rX = useSpring(tiltX, { stiffness: 60, damping: 16 })
  const rY = useSpring(tiltY, { stiffness: 60, damping: 16 })
  const onMove = (e: React.MouseEvent) => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const { innerWidth, innerHeight } = window
    tiltY.set((e.clientX / innerWidth - 0.5) * 6)
    tiltX.set((e.clientY / innerHeight - 0.5) * -5)
  }

  const sealTop = slabPaths(LAYERS[4].cy, LAYERS[4].t).top

  return (
    <div
      ref={containerRef}
      onMouseMove={onMove}
      className={reduce ? 'relative' : 'relative h-[240vh] lg:h-[300vh]'}
    >
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden gpp-grid-bg">
        {/* Scène axonométrique */}
        <motion.div
          style={{ rotateX: rX, rotateY: rY, perspective: 1200 }}
          className="pointer-events-none absolute inset-x-0 top-14 flex h-[48%] justify-center lg:inset-auto lg:right-0 lg:top-1/2 lg:h-[88%] lg:w-[62%] lg:-translate-y-1/2"
        >
          <svg
            viewBox="0 0 980 660"
            className="h-full w-auto max-w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Coupe axonométrique d'un système de plancher industriel : dalle préparée, primaire époxy, couche structurale, diffusion de flocons et scellant"
          >
            <defs>
              <pattern id="gpp-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="10" height="10" fill="#A8A8A0" />
                <line x1="0" y1="0" x2="0" y2="10" stroke="#8E8E85" strokeWidth="2" />
              </pattern>
              <pattern id="gpp-flakes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
                <rect width="26" height="26" fill="#565B64" />
                <circle cx="5" cy="7" r="1.6" fill="#8E9088" />
                <circle cx="17" cy="4" r="1.2" fill="#C9C9C1" />
                <circle cx="11" cy="17" r="1.5" fill="#9FAFE4" />
                <circle cx="22" cy="20" r="1.3" fill="#83878F" />
              </pattern>
              <linearGradient id="gpp-sheen" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.55" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <clipPath id="gpp-seal-face">
                <path d={sealTop} />
              </clipPath>
            </defs>

            {/* Ombre portée au sol */}
            <ellipse cx={CX} cy={620} rx={300} ry={26} fill="#16191E" opacity="0.07" />

            {LAYERS.map((layer) => (
              <SlabGroup key={layer.name} layer={layer} progress={progress} />
            ))}

            {/* Lustre final, borné à la face du scellant assemblé */}
            <g clipPath="url(#gpp-seal-face)">
              <motion.rect
                style={{ x: sheenX }}
                x={CX - 130}
                y={LAYERS[4].cy - H - 10}
                width={260}
                height={2 * H + 20}
                fill="url(#gpp-sheen)"
                transform="skewX(-18)"
              />
            </g>
          </svg>
        </motion.div>

        {/* Bloc texte, ancré bas-gauche */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 pb-12 md:px-8 lg:pb-20">
          <p
            aria-hidden
            className="mb-5 font-gpp-mono text-[11px] tracking-[0.16em] text-gpp-blue"
          >
            {readout}
          </p>
          <h1 className="max-w-2xl font-gpp text-4xl font-extrabold leading-none tracking-tighter text-gpp-ink md:text-6xl">
            Des planchers industriels
            <br />
            à l&apos;échelle de vos chantiers.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gpp-ink-soft">
            Systèmes de revêtement haute performance pour entrepôts, usines et
            stationnements. De 5 000 à plus de 100 000 pi², partout au Québec.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-8">
            <CtaPlanifier />
            <CtaExplorer />
          </div>
        </div>
      </div>
    </div>
  )
}
