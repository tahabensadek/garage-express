'use client'

import { useRef } from 'react'
import Image from 'next/image'

const SECTORS = [
  {
    img: '/images/after-2.png',
    name: 'Entrepôts et logistique',
    note: 'Charges de racks, allées de chariots, marquage 5S',
  },
  {
    img: '/images/garage-bright.png',
    name: 'Agroalimentaire',
    note: 'Lavage haute pression, chocs thermiques, exigences sanitaires',
  },
  {
    img: '/images/after-3.png',
    name: 'Manufacturier',
    note: 'Résistance chimique, zones de procédé, antidérapant calibré',
  },
  {
    img: '/images/hero-car2.png',
    name: 'Stationnements étagés',
    note: 'Membranes de circulation, sels de déglaçage, rampes',
  },
  {
    img: '/images/after-1.png',
    name: 'Commercial et institutionnel',
    note: 'Trafic public, entretien réduit, esthétique durable',
  },
]

export default function GppSectors() {
  const railRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector('article')
    const step = card ? card.clientWidth + 24 : 440
    rail.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section id="secteurs" className="border-t border-gpp-line py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-gpp text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
            Chaque secteur a ses contraintes.
          </h2>
          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                onClick={() => scrollBy(dir as 1 | -1)}
                aria-label={dir === 1 ? 'Secteurs suivants' : 'Secteurs précédents'}
                className="border border-gpp-ink p-3 text-gpp-ink transition-colors hover:bg-gpp-ink hover:text-gpp-paper active:scale-[0.96]"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path
                    d={dir === 1 ? 'M1 8 H14 M9 3 L14 8 L9 13' : 'M15 8 H2 M7 3 L2 8 L7 13'}
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="gpp-rail mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto"
      >
        {SECTORS.map((s) => (
          <article key={s.name} className="group w-[78vw] shrink-0 snap-start sm:w-[420px]">
            <div className="gpp-duotone relative aspect-[4/3] border border-gpp-line">
              <Image
                src={s.img}
                alt={`Plancher industriel, secteur ${s.name}`}
                fill
                sizes="(max-width: 640px) 78vw, 420px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>
            <h3 className="mt-5 font-gpp text-xl font-bold tracking-tight">{s.name}</h3>
            <p className="mt-2 font-gpp-mono text-[11px] uppercase tracking-[0.12em] leading-relaxed text-gpp-ink-soft">
              {s.note}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
