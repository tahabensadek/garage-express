'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

const STEPS = [
  {
    title: 'Relevé technique et essais',
    text: "Humidité relative en dalle, cohésion de surface, planéité et points critiques : on chiffre sur des mesures, pas sur des photos.",
    deliverable: "rapport d'essais et devis technique",
  },
  {
    title: 'Préparation mécanique',
    text: 'Grenaillage et meulage diamant pour un profil CSP contrôlé. La préparation fait la garantie.',
    deliverable: 'profil de surface conforme au système',
  },
  {
    title: 'Application du système',
    text: "Équipes dédiées, fenêtres de cure respectées, contrôle d'épaisseur au mil, journal de chantier quotidien.",
    deliverable: "journal d'application signé",
  },
  {
    title: 'Lignage et marquage',
    text: "Allées de circulation, zones piétonnes, identification 5S : le plancher devient un outil d'opération.",
    deliverable: 'plan de marquage tel que construit',
  },
  {
    title: 'Remise en service par zones',
    text: 'Phasage par zones pour maintenir vos opérations pendant les travaux. Aucune surprise au calendrier.',
    deliverable: 'calendrier de phasage et garantie écrite',
  },
]

export default function GppProcess() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.75', 'end 0.6'],
  })
  const rail = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section
      id="processus"
      className="border-t border-gpp-line bg-gpp-paper-2 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-gpp-mono text-[11px] uppercase tracking-[0.2em] text-gpp-blue">
            Processus
          </p>
          <h2 className="mt-4 font-gpp text-4xl font-extrabold leading-none tracking-tighter md:text-5xl">
            Une méthode de chantier, pas une pose de peinture.
          </h2>
          <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-gpp-ink-soft">
            Chaque étape produit un livrable versé à votre dossier de projet.
            Votre surintendant sait toujours où en est le plancher.
          </p>
        </div>

        <ol ref={listRef} className="relative pl-8" aria-label="Étapes du chantier">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-gpp-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: rail }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gpp-blue motion-reduce:hidden"
          />
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ y: 32 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`py-9 ${i > 0 ? 'border-t border-gpp-line' : ''}`}
            >
              <h3 className="font-gpp text-2xl font-bold tracking-tight md:text-3xl">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-gpp-ink-soft">
                {s.text}
              </p>
              <p className="mt-4 font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-blue">
                Livrable : {s.deliverable}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
