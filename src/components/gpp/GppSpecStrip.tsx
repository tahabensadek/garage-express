'use client'

import { motion } from 'framer-motion'

// Bande de faits produits. Seul « changement de matière » de la page :
// fond encre, chiffres oversize, annotations mono.
const FACTS = [
  { figure: '100 %', label: 'solides, zéro COV' },
  { figure: '24 à 72 h', label: 'remise en service' },
  { figure: '100 000+', label: 'pi² par projet, dès 5 000' },
  { figure: '48 h', label: 'soumission chiffrée' },
]

export default function GppSpecStrip() {
  return (
    <section className="bg-gpp-ink text-gpp-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <motion.div
            key={f.figure}
            initial={{ y: 28 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`px-6 py-10 md:px-10 md:py-14 ${
              i > 0 ? 'border-l border-white/10' : ''
            } ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''} ${
              i === 2 ? 'border-l-0 lg:border-l' : ''
            }`}
          >
            <p className="font-gpp text-3xl font-extrabold tracking-tighter md:text-5xl">
              {f.figure}
            </p>
            <p className="mt-3 font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-paper/60">
              {f.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
