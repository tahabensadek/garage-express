'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Band = { h: number; fill: string; label?: string }

type System = {
  name: string
  desc: string
  thickness: string
  service: string
  usages: string
  bands: Band[]
}

const SYSTEMS: System[] = [
  {
    name: 'Époxy 100 % solides',
    desc: "Le standard des aires de production et d'entreposage. Construction multicouche sans solvant, haute résistance chimique et mécanique.",
    thickness: '12 à 40 mils',
    service: '24 à 72 h',
    usages: 'entrepôts, aires de production, ateliers',
    bands: [
      { h: 10, fill: '#E4E5DE', label: 'scellant' },
      { h: 26, fill: '#2447C5', label: 'époxy 100 % solides' },
      { h: 8, fill: '#AEBCEC', label: 'primaire' },
      { h: 34, fill: '#C9C9C1', label: 'dalle CSP 3-5' },
    ],
  },
  {
    name: 'Polyaspartique',
    desc: "Cure rapide et stabilité UV : la solution des fenêtres de travail serrées, applicable jusqu'à basse température.",
    thickness: '6 à 20 mils',
    service: '4 à 24 h',
    usages: 'stationnements, quais, zones à délai critique',
    bands: [
      { h: 12, fill: '#E4E5DE', label: 'polyaspartique UV' },
      { h: 14, fill: '#2447C5', label: 'couche de base' },
      { h: 34, fill: '#C9C9C1', label: 'dalle CSP 2-3' },
    ],
  },
  {
    name: 'Polyuréthane-ciment',
    desc: 'Le système des environnements agroalimentaires : chocs thermiques, lavage haute pression, planchers de procédé.',
    thickness: '1/4 à 3/8 po',
    service: '12 à 24 h',
    usages: 'agroalimentaire, cuisines industrielles, zones humides',
    bands: [
      { h: 40, fill: '#2447C5', label: 'polyuréthane-ciment monolithique' },
      { h: 34, fill: '#C9C9C1', label: 'dalle scarifiée, ancrages' },
    ],
  },
  {
    name: 'Densification et scellage',
    desc: 'Densifieur au silicate de lithium et polissage mécanique pour dalles exposées à fort trafic, sans membrane à entretenir.',
    thickness: 'pénétrant, sans film',
    service: 'immédiate',
    usages: 'centres de distribution, allées de chariots',
    bands: [
      { h: 12, fill: '#8FA0DC', label: 'zone densifiée' },
      { h: 62, fill: '#C9C9C1', label: 'dalle polie mécaniquement' },
    ],
  },
]

// Coupe de système : bandes empilées à l'échelle, annotations mono.
function SystemCut({ bands }: { bands: Band[] }) {
  const total = bands.reduce((s, b) => s + b.h, 0)
  let y = 8
  return (
    <svg viewBox="0 0 360 120" className="w-full max-w-md" aria-hidden>
      {bands.map((b) => {
        const rect = (
          <g key={b.label}>
            <rect x="8" y={y} width="200" height={b.h} fill={b.fill} stroke="#16191E" strokeOpacity="0.12" />
            <line x1="212" y1={y + b.h / 2} x2="228" y2={y + b.h / 2} stroke="#8E9088" strokeWidth="1" />
            <text x="234" y={y + b.h / 2 + 3.5} fontSize="10" letterSpacing="0.04em" fill="#3E434C" className="font-gpp-mono">
              {b.label}
            </text>
          </g>
        )
        y += b.h
        return rect
      })}
      <line x1="8" y1={total + 8} x2="208" y2={total + 8} stroke="#16191E" strokeWidth="1.5" />
    </svg>
  )
}

export default function GppSystems() {
  const [open, setOpen] = useState(0)

  return (
    <section id="systemes" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <p className="font-gpp-mono text-[11px] uppercase tracking-[0.2em] text-gpp-blue">
        Systèmes
      </p>
      <h2 className="mt-4 max-w-3xl font-gpp text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
        Quatre systèmes, une seule responsabilité.
      </h2>
      <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-gpp-ink-soft">
        Le bon système dépend de vos charges, de votre chimie et de vos fenêtres
        d&apos;arrêt. GPP prescrit, prépare et applique : un seul responsable du
        relevé à la garantie.
      </p>

      <div className="mt-14 border-t border-gpp-ink">
        {SYSTEMS.map((s, i) => {
          const isOpen = open === i
          return (
            <div key={s.name} className="border-b border-gpp-line">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span className="font-gpp text-2xl font-bold tracking-tight md:text-3xl">
                  {s.name}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0 font-gpp text-3xl font-light leading-none text-gpp-blue"
                  aria-hidden
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-10 pb-10 md:grid-cols-2">
                      <div>
                        <p className="max-w-[55ch] text-base leading-relaxed text-gpp-ink-soft">
                          {s.desc}
                        </p>
                        <dl className="mt-6 border-t border-gpp-line">
                          {[
                            ['ÉPAISSEUR', s.thickness],
                            ['REMISE EN SERVICE', s.service],
                            ['USAGES', s.usages],
                          ].map(([k, v]) => (
                            <div
                              key={k}
                              className="flex justify-between gap-6 border-b border-gpp-line py-3"
                            >
                              <dt className="font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-ink-soft">
                                {k}
                              </dt>
                              <dd className="text-right font-gpp-mono text-[12px] text-gpp-ink">
                                {v}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                      <div className="flex items-start justify-start md:justify-end">
                        <SystemCut bands={s.bands} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
