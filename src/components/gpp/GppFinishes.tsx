'use client'

import { useState } from 'react'
import Image from 'next/image'

// Échantillons réels du catalogue de flocons (fichiers AVIF du repo).
const SWATCHES = [
  { file: 'F9202_CARBON_PILE.avif', code: 'F9202', name: 'Carbon' },
  { file: 'F9203_FELDSPAR_PILE.avif', code: 'F9203', name: 'Feldspar' },
  { file: 'F9205_SABLE_PILE.avif', code: 'F9205', name: 'Sable' },
  { file: 'F9303_PUMICE_PILE.avif', code: 'F9303', name: 'Pumice' },
  { file: 'F9304_OBSIDIAN_PILE.avif', code: 'F9304', name: 'Obsidian' },
  { file: 'F9305_GARNET_PILE.avif', code: 'F9305', name: 'Garnet' },
  { file: 'F9309_BASALT_PILE.avif', code: 'F9309', name: 'Basalt' },
  { file: 'F9311_DOLERITE_PILE.avif', code: 'F9311', name: 'Dolerite' },
  { file: 'F9313_SPILITE_PILE.avif', code: 'F9313', name: 'Spilite' },
  { file: 'F9320_SOAPSTONE_PILE.avif', code: 'F9320', name: 'Soapstone' },
  { file: 'FB-310_ORBIT_PILE.avif', code: 'FB-310', name: 'Orbit' },
  { file: 'FB-320_CROSSBOW_PILE.avif', code: 'FB-320', name: 'Crossbow' },
  { file: 'FB-330_POLAR_PILE.avif', code: 'FB-330', name: 'Polar' },
  { file: 'FB-411_DOMINO_PILE.avif', code: 'FB-411', name: 'Domino' },
  { file: 'FB-424_QUICKSILVER_PILE.avif', code: 'FB-424', name: 'Quicksilver' },
  { file: 'FB-427_STONEHENGE_PILE.avif', code: 'FB-427', name: 'Stonehenge' },
  { file: 'FB-6003_WEATHERED_GRAY_PILE-2.avif', code: 'FB-6003', name: 'Weathered Gray' },
  { file: 'FB-602_SNOWFALL_PILE.avif', code: 'FB-602', name: 'Snowfall' },
]

export default function GppFinishes() {
  const [selected, setSelected] = useState(0)
  const active = SWATCHES[selected]

  return (
    <section id="finis" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <h2 className="max-w-3xl font-gpp text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
        Le cahier des finis.
      </h2>
      <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-gpp-ink-soft">
        42 mélanges de flocons standards, teintes solides et quartz teintés sur
        demande. Les échantillons physiques accompagnent chaque soumission.
      </p>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <figure className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square border border-gpp-ink">
            <Image
              key={active.file}
              src={`/flakes/${active.file}`}
              alt={`Mélange de flocons ${active.name}, code ${active.code}, vue macro`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <figcaption className="flex items-center justify-between border border-t-0 border-gpp-ink px-4 py-3">
            <span className="font-gpp text-lg font-bold tracking-tight">{active.name}</span>
            <span className="font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-ink-soft">
              {active.code} · vue macro
            </span>
          </figcaption>
        </figure>

        <div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" role="listbox" aria-label="Choix du mélange de flocons">
            {SWATCHES.map((s, i) => (
              <button
                key={s.file}
                role="option"
                aria-selected={selected === i}
                aria-label={`${s.name} ${s.code}`}
                onClick={() => setSelected(i)}
                className={`relative aspect-square overflow-hidden transition-transform duration-200 hover:scale-[1.05] active:scale-[0.97] motion-reduce:transition-none ${
                  selected === i
                    ? 'ring-2 ring-gpp-blue ring-offset-2 ring-offset-gpp-paper'
                    : 'border border-gpp-line'
                }`}
              >
                <Image
                  src={`/flakes/${s.file}`}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
          <p className="mt-8 max-w-[55ch] font-gpp-mono text-[11px] uppercase tracking-[0.12em] leading-relaxed text-gpp-ink-soft">
            Sélection : {active.name} ({active.code}). Densité de diffusion et
            granulométrie ajustées selon le trafic et le niveau antidérapant requis.
          </p>
        </div>
      </div>
    </section>
  )
}
