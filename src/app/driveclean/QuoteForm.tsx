'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight, ArrowLeft, Check, CheckCircle, Phone, Envelope, User, MapPin,
  Sparkle, ShieldCheck, Clock, Lightning,
} from '@phosphor-icons/react'
import {
  SURFACES, MATERIALS, SIZES, TIMINGS, ADDONS,
  packagesFor, priceFor, formatPrice,
  type SurfaceId, type MaterialId, type SizeId, type PackageId,
} from './pricing'

const STEP_LABELS = ['Surface', 'Superficie', 'Forfait', 'Options', 'Coordonnées']

type Answers = {
  surface: SurfaceId | ''
  material: MaterialId | ''
  size: SizeId | ''
  pkg: PackageId | ''
  addons: string[]
  timing: string
  name: string
  phone: string
  email: string
  address: string
  city: string
  notes: string
}

const EMPTY: Answers = {
  surface: '', material: '', size: '', pkg: '', addons: [], timing: '',
  name: '', phone: '', email: '', address: '', city: '', notes: '',
}

function formatPhoneInput(raw: string) {
  let n = raw.replace(/\D/g, '')
  if (n.length === 11 && n.startsWith('1')) n = n.slice(1)
  n = n.slice(0, 10)
  if (n.length <= 3) return n
  if (n.length <= 6) return `${n.slice(0, 3)}-${n.slice(3)}`
  return `${n.slice(0, 3)}-${n.slice(3, 6)}-${n.slice(6)}`
}

function Choice({
  active, onClick, title, sub, right, badge,
}: {
  active: boolean
  onClick: () => void
  title: string
  sub?: string
  right?: React.ReactNode
  badge?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
        active
          ? 'border-sky-500 bg-sky-50 shadow-lg shadow-sky-500/10'
          : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
          active ? 'border-sky-500 bg-sky-500' : 'border-slate-300'
        }`}
      >
        {active && <Check weight="bold" size={11} color="#fff" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-slate-900 text-sm">{title}</span>
          {badge && (
            <span className="text-[10px] font-black uppercase tracking-wider bg-sky-500 text-white px-2 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        {sub && <div className="text-slate-500 text-xs mt-0.5">{sub}</div>}
      </div>
      {right}
    </button>
  )
}

export default function QuoteForm() {
  const [step, setStep] = useState(1)
  const [a, setA] = useState<Answers>(EMPTY)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => setA(p => ({ ...p, [k]: v }))

  // Les étapes n'ont pas la même hauteur : sans ça, on atterrit au milieu de la suivante.
  // Le recalage doit se faire après le rendu, sinon on vise l'ancienne hauteur.
  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const el = cardRef.current
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' })
  }, [step])

  const packages = useMemo(() => packagesFor((a.material || 'pave') as MaterialId), [a.material])
  const chosen = packages.find(p => p.id === a.pkg)

  const basePrice = chosen && a.size ? priceFor(chosen.base, a.size as SizeId) : null
  const addonTotal = a.addons.reduce((sum, id) => sum + (ADDONS.find(x => x.id === id)?.price ?? 0), 0)
  const total = basePrice === null ? null : basePrice + addonTotal
  const customQuote = a.size === 'xl'

  const canContinue = [
    false,
    !!a.surface,
    !!a.material && !!a.size,
    !!a.pkg,
    !!a.timing,
    a.name.trim().length > 1 && a.phone.replace(/\D/g, '').length === 10,
  ][step]

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canContinue) return
    setSending(true)
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'driveclean-quote',
          locale: 'fr',
          name: a.name,
          phone: a.phone,
          email: a.email,
          city: a.city,
          address: a.address,
          garageSize: `${a.surface} · ${a.material} · ${a.size}`,
          cracks: a.timing,
          message: [
            `Forfait : ${chosen?.name ?? '—'}`,
            `Options : ${a.addons.map(id => ADDONS.find(x => x.id === id)?.label).join(', ') || 'aucune'}`,
            `Estimé : ${total === null ? 'sur mesure' : formatPrice(total)}`,
            a.notes,
          ].filter(Boolean).join('\n'),
        }),
      })
    } catch {
      /* preview — l'échec réseau ne bloque pas la confirmation */
    }
    setSending(false)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl shadow-sky-900/20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center mx-auto mb-5">
          <CheckCircle weight="duotone" size={34} color="#0EA5E9" />
        </div>
        <h3 className="dc-title text-3xl text-slate-900 mb-3">C&apos;est réservé, {a.name.split(' ')[0]}</h3>
        <p className="text-slate-600 mb-7">
          Votre soumission est envoyée à la succursale la plus proche. Un coordonnateur vous appelle
          au <strong className="text-slate-900">{a.phone}</strong> dans les prochaines minutes pour confirmer la date.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 mb-7">
          {[
            ['Forfait', chosen?.name ?? '—'],
            ['Superficie', SIZES.find(s => s.id === a.size)?.label ?? '—'],
            ['Options', a.addons.length ? `${a.addons.length} ajoutée${a.addons.length > 1 ? 's' : ''}` : 'Aucune'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-sm border-b border-slate-200 pb-3 last:border-0 last:pb-0">
              <span className="text-slate-500">{k}</span>
              <span className="font-bold text-slate-900">{v}</span>
            </div>
          ))}
          <div className="flex justify-between items-baseline pt-2 border-t border-slate-200">
            <span className="text-slate-500 text-sm">Total estimé</span>
            <span className="dc-title text-3xl text-sky-600">
              {total === null ? 'Sur mesure' : formatPrice(total)}
            </span>
          </div>
        </div>

        <a href="tel:18554783825" className="dc-btn dc-btn-primary px-8 py-4">
          <Phone weight="duotone" size={18} /> Parler à quelqu&apos;un maintenant
        </a>
      </div>
    )
  }

  return (
    <div ref={cardRef} className="bg-white rounded-3xl shadow-2xl shadow-sky-900/20 overflow-hidden">
      {/* Barre de progression */}
      <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-sky-600">
            Étape {step} sur 5
          </span>
          <span className="text-xs font-semibold text-slate-400">{STEP_LABELS[step - 1]}</span>
        </div>
        <div className="flex gap-1.5">
          {STEP_LABELS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                i < step ? 'bg-sky-500' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="px-6 sm:px-8 py-7">
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h3 className="dc-title text-2xl text-slate-900 mb-1">Qu&apos;est-ce qu&apos;on lave ?</h3>
              <p className="text-slate-500 text-sm">Choisissez la surface principale. On ajoutera le reste à l&apos;étape 4.</p>
            </div>
            <div className="space-y-2.5">
              {SURFACES.map(s => (
                <Choice
                  key={s.id}
                  active={a.surface === s.id}
                  onClick={() => { set('surface', s.id); setStep(2) }}
                  title={s.label}
                  sub={s.sub}
                  badge={s.featured ? 'Spécialité' : undefined}
                />
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="dc-title text-2xl text-slate-900 mb-1">C&apos;est fait en quoi, et c&apos;est grand comment ?</h3>
              <p className="text-slate-500 text-sm">Une estimation à l&apos;œil suffit — on confirme sur place, sans changer le prix.</p>
            </div>

            <div>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-slate-400 mb-2.5">Matériau</div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {MATERIALS.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => set('material', m.id)}
                    className={`text-left px-4 py-3.5 rounded-2xl border-2 transition-all ${
                      a.material === m.id
                        ? 'border-sky-500 bg-sky-50'
                        : 'border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <div className="font-bold text-slate-900 text-sm">{m.label}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{m.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-slate-400 mb-2.5">Superficie</div>
              <div className="space-y-2.5">
                {SIZES.map(s => (
                  <Choice
                    key={s.id}
                    active={a.size === s.id}
                    onClick={() => set('size', s.id)}
                    title={s.label}
                    sub={s.sub}
                    right={
                      <span className="text-xs font-bold text-slate-400 whitespace-nowrap">
                        {s.factor
                          ? `dès ${formatPrice(priceFor(249, s.id)!)}`
                          : 'sur mesure'}
                      </span>
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="dc-title text-2xl text-slate-900 mb-1">Jusqu&apos;où on va ?</h3>
              <p className="text-slate-500 text-sm">
                Prix fixes affichés pour votre superficie. Ce que vous voyez est ce que vous payez.
              </p>
            </div>

            <div className="space-y-3">
              {packages.map(p => {
                const price = priceFor(p.base, (a.size || 's') as SizeId)
                const active = a.pkg === p.id
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => set('pkg', p.id)}
                    className={`w-full text-left rounded-2xl border-2 transition-all overflow-hidden ${
                      active
                        ? 'border-sky-500 shadow-xl shadow-sky-500/15'
                        : 'border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    {p.badge && (
                      <div className="bg-sky-500 text-white text-[10px] font-black uppercase tracking-[0.2em] text-center py-1.5">
                        {p.badge}
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="dc-title text-xl text-slate-900">{p.name}</div>
                          <div className="text-slate-500 text-xs mt-0.5">{p.tagline}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="dc-title text-2xl text-sky-600">
                            {customQuote || price === null ? 'Sur mesure' : formatPrice(price)}
                          </div>
                          <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                            tout inclus
                          </div>
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {p.includes.map((item, i) => (
                          <li key={i} className="flex gap-2.5 items-start">
                            <Check weight="bold" size={13} color="#0EA5E9" className="flex-shrink-0 mt-1" />
                            <span className="text-slate-600 text-xs leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
                        <ShieldCheck weight="duotone" size={15} color="#0EA5E9" />
                        <span className="text-xs font-bold text-slate-700">{p.guarantee}</span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="dc-title text-2xl text-slate-900 mb-1">On est déjà là — on ajoute quoi ?</h3>
              <p className="text-slate-500 text-sm">
                Ajouté au même passage, sans deuxième frais de déplacement.
              </p>
            </div>

            <div className="space-y-2.5">
              {ADDONS.map(x => {
                const active = a.addons.includes(x.id)
                return (
                  <Choice
                    key={x.id}
                    active={active}
                    onClick={() =>
                      set('addons', active ? a.addons.filter(i => i !== x.id) : [...a.addons, x.id])
                    }
                    title={x.label}
                    sub={x.sub}
                    right={
                      <span className={`text-sm font-black whitespace-nowrap ${active ? 'text-sky-600' : 'text-slate-400'}`}>
                        + {formatPrice(x.price)}
                      </span>
                    }
                  />
                )
              })}
            </div>

            <div>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-slate-400 mb-2.5">
                Quand souhaitez-vous ça ?
              </div>
              <div className="space-y-2.5">
                {TIMINGS.map(t => (
                  <Choice
                    key={t.id}
                    active={a.timing === t.id}
                    onClick={() => set('timing', t.id)}
                    title={t.label}
                    sub={t.sub}
                    badge={t.badge}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h3 className="dc-title text-2xl text-slate-900 mb-1">Où on envoie l&apos;équipe ?</h3>
              <p className="text-slate-500 text-sm">
                Dernière étape. Aucun dépôt, aucune carte de crédit demandée.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-sky-500 bg-sky-50 p-5">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600 mb-3">
                Votre soumission
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">{chosen?.name}</span>
                  <span className="font-bold text-slate-900">
                    {customQuote || basePrice === null ? 'Sur mesure' : formatPrice(basePrice)}
                  </span>
                </div>
                {a.addons.map(id => {
                  const x = ADDONS.find(i => i.id === id)!
                  return (
                    <div key={id} className="flex justify-between text-slate-500">
                      <span>{x.label}</span>
                      <span className="font-semibold">+ {formatPrice(x.price)}</span>
                    </div>
                  )
                })}
                <div className="flex justify-between items-baseline pt-3 mt-1 border-t border-sky-200">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="dc-title text-3xl text-sky-600">
                    {customQuote || total === null ? 'Sur mesure' : formatPrice(total)}
                  </span>
                </div>
              </div>
              <p className="text-slate-500 text-xs mt-3">
                Taxes en sus. Prix bloqué 60 jours — pas de supplément une fois l&apos;équipe sur place.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-2">
                  <User weight="duotone" size={14} color="#0EA5E9" /> Nom complet *
                </label>
                <input
                  required value={a.name} onChange={e => set('name', e.target.value)}
                  autoComplete="name" placeholder="Marie Tremblay"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-2">
                  <Phone weight="duotone" size={14} color="#0EA5E9" /> Téléphone *
                </label>
                <input
                  required type="tel" value={a.phone}
                  onChange={e => set('phone', formatPhoneInput(e.target.value))}
                  autoComplete="tel" placeholder="514-555-0134"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-slate-900 text-sm tracking-wide"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-2">
                  <Envelope weight="duotone" size={14} color="#0EA5E9" /> Courriel
                </label>
                <input
                  type="email" value={a.email} onChange={e => set('email', e.target.value)}
                  autoComplete="email" placeholder="marie@exemple.ca"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-slate-900 font-bold text-xs mb-2">
                  <MapPin weight="duotone" size={14} color="#0EA5E9" /> Ville
                </label>
                <input
                  value={a.city} onChange={e => set('city', e.target.value)}
                  autoComplete="address-level2" placeholder="Boucherville"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-slate-900 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-900 font-bold text-xs mb-2 block">
                Quelque chose qu&apos;on devrait savoir ?
              </label>
              <textarea
                rows={2} value={a.notes} onChange={e => set('notes', e.target.value)}
                placeholder="Ex. : grosse tache d'huile devant le garage, chien dans la cour…"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-slate-900 text-sm resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><Lightning weight="duotone" size={14} color="#0EA5E9" /> Rappel en moins de 15 min</span>
              <span className="flex items-center gap-1.5"><ShieldCheck weight="duotone" size={14} color="#0EA5E9" /> Assurance responsabilité 2 M$</span>
              <span className="flex items-center gap-1.5"><Clock weight="duotone" size={14} color="#0EA5E9" /> Aucun engagement</span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center gap-3 pt-7 mt-6 border-t border-slate-100">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="dc-btn dc-btn-soft px-5 py-3.5 text-sm"
            >
              <ArrowLeft weight="bold" size={16} /> Retour
            </button>
          )}

          {step < 5 ? (
            <button
              type="button"
              disabled={!canContinue}
              onClick={() => setStep(step + 1)}
              className="dc-btn dc-btn-primary flex-1 py-3.5 text-sm"
            >
              Continuer <ArrowRight weight="bold" size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canContinue || sending}
              className="dc-btn dc-btn-primary flex-1 py-3.5 text-sm"
            >
              {sending ? 'Envoi…' : <>Réserver ma date <Sparkle weight="fill" size={16} /></>}
            </button>
          )}
        </div>

        {step > 1 && step < 5 && total !== null && !customQuote && a.pkg && (
          <div className="mt-4 flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total estimé</span>
            <span className="dc-title text-xl text-sky-600">{formatPrice(total)}</span>
          </div>
        )}
      </form>
    </div>
  )
}
