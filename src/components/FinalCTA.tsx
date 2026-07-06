'use client'
import { motion } from 'framer-motion'
import { Phone, ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { useTranslations } from '@/hooks/useTranslations'

export default function FinalCTA() {
  const { get } = useTranslations()

  return (
    <section className="py-28 bg-dark relative overflow-hidden">
      {/* Halo rouge premium */}
      <div className="glow-red absolute -top-40 inset-x-0 h-[28rem] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[0.95] mb-6">
            {get('finalCta.title')}
            <span className="block text-gradient">{get('finalCta.titleHighlight')}</span>
            <span className="block text-white/50">{get('finalCta.titleEnd')}</span>
          </h2>
          <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            {get('finalCta.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a href="#soumission" className="btn-primary group px-10 py-5 text-lg font-black">
              {get('finalCta.ctaPrimary')}
              <ArrowRight weight="bold" size={24} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={`tel:${get('finalCta.ctaPhone').replace(/-/g, '')}`}
              onClick={() => (window as any).gtag?.('event', 'conversion', { send_to: 'AW-17940446235/AoXGCLDrhI0cEJv41epC', value: 1.0, currency: 'CAD' })}
              className="btn-ghost px-10 py-5 text-lg"
            >
              <Phone weight="duotone" size={24} color="#DC2626" />
              {get('finalCta.ctaPhone')}
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-white/60 text-sm font-medium">
            {[get('finalCta.trust1'), get('finalCta.trust2'), get('finalCta.trust3'), get('finalCta.trust4')].map((t, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                <CheckCircle weight="fill" size={16} color="#DC2626" />
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
