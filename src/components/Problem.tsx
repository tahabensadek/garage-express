'use client'
import { useEffect } from 'react'
import { useTranslations } from '@/hooks/useTranslations'
import { X } from '@phosphor-icons/react'

export default function Problem() {
  const { get, locale } = useTranslations()

  const problems = [
    { title: get('problem.problem1Title'), desc: get('problem.problem1Desc') },
    { title: get('problem.problem2Title'), desc: get('problem.problem2Desc') },
    { title: get('problem.problem3Title'), desc: get('problem.problem3Desc') },
    { title: get('problem.problem4Title'), desc: get('problem.problem4Desc') },
    { title: get('problem.problem5Title'), desc: get('problem.problem5Desc') },
    { title: get('problem.problem6Title'), desc: get('problem.problem6Desc') },
  ]

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="pourquoi" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal">
          <span className="eyebrow eyebrow-center mb-6">{get('problem.badge')}</span>
          <h2 className="section-title text-dark mb-6">
            {get('problem.title')}
            <span className="block text-gradient">{get('problem.titleHighlight')}</span>
            <span className="block text-dark">{get('problem.titleEnd')}</span>
          </h2>
          <p className="text-lg text-zinc-600 leading-relaxed">
            {get('problem.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {problems.map((p, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 4) + 1} card-light card-lift p-6 flex gap-4`}>
              <div className="w-8 h-8 bg-red-50 border border-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <X weight="bold" size={14} color="#DC2626" />
              </div>
              <div>
                <h3 className="font-bold text-dark mb-2 text-base">{p.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal relative overflow-hidden bg-dark text-white rounded-3xl p-10 text-center max-w-3xl mx-auto">
          <div className="glow-red absolute -top-24 inset-x-0 h-48 pointer-events-none" />
          <div className="relative font-display text-4xl font-black uppercase tracking-tight mb-4">
            {get('problem.bridgeTitle')}<br />
            <span className="text-gradient">{get('problem.bridgeHighlight')}</span>
          </div>
          <p className="relative text-white/75 text-lg mb-7">
            {get('problem.bridgeText')}
          </p>
          <a href="#soumission" className="relative btn-primary px-8 py-4 text-base">
            {get('problem.bridgeCta')}
          </a>
          <div className="mt-5">
            <a href={`/${locale}/polyaspartique`} className="text-white/50 text-sm hover:text-white/80 transition-colors underline underline-offset-4">
              {get('common.learnMoreSystem')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}