'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, Star, Check, ArrowRight, ShieldCheck, Clock, Drop, Sparkle,
  MapPin, Quotes, Truck, Leaf, WarningOctagon, CurrencyDollar, CalendarCheck,
} from '@phosphor-icons/react'
import QuoteForm from './QuoteForm'
import { ADDONS, SIZES, packagesFor, priceFor, formatPrice } from './pricing'
import { MEDIA } from './media'

const PHONE_DISPLAY = '1 855 478-3825'
const PHONE_HREF = 'tel:18554783825'

const BRANCHES = [
  { city: 'Montréal', zone: 'Île de Montréal, Ouest-de-l\'Île' },
  { city: 'Laval', zone: 'Chomedey, Sainte-Dorothée, Vimont' },
  { city: 'Rive-Sud', zone: 'Longueuil, Brossard, Boucherville, La Prairie' },
  { city: 'Rive-Nord', zone: 'Terrebonne, Repentigny, Blainville' },
  { city: 'Québec', zone: 'Sainte-Foy, Lévis, Beauport' },
  { city: 'Gatineau', zone: 'Aylmer, Hull, secteur Ottawa' },
  { city: 'Sherbrooke', zone: 'Estrie, Magog, Granby' },
  { city: 'Trois-Rivières', zone: 'Mauricie, Bécancour, Shawinigan' },
]

const REVIEWS = [
  {
    name: 'Julie Bergeron', city: 'Boucherville', stars: 5,
    text: 'Mon pavé avait 11 ans et était devenu vert-noir. Ils sont arrivés à 8h, repartis à 11h30, et l\'entrée a littéralement l\'air neuve. Le prix affiché sur le site est exactement ce que j\'ai payé.',
  },
  {
    name: 'Marc-André Fortin', city: 'Terrebonne', stars: 5,
    text: 'J\'ai pris le forfait avec sable polymère. Deux étés plus tard, zéro mauvaise herbe entre les blocs. Avant je passais mes fins de semaine à désherber.',
  },
  {
    name: 'Nathalie Ouellet', city: 'Sainte-Foy', stars: 5,
    text: 'J\'ai eu trois soumissions. Les deux autres voulaient venir « évaluer » avant de donner un prix. Ici j\'avais mon montant en 2 minutes sur le site. Devinez qui a eu le contrat.',
  },
  {
    name: 'Simon Lachance', city: 'Aylmer', stars: 5,
    text: 'Le scellant fait une vraie différence pour le sel l\'hiver. L\'équipe a aussi lavé mes marches et mon trottoir pour presque rien puisqu\'ils étaient déjà sur place.',
  },
]

const FAQS = [
  {
    q: 'Le prix affiché sur le site est-il vraiment le prix final ?',
    a: 'Oui. Vous choisissez votre superficie et votre forfait, et le montant est bloqué 60 jours. La seule situation où on revient vers vous, c\'est une surface de plus de 1 200 pi² ou un dommage structurel visible — et dans ce cas vous le savez avant qu\'on démarre la machine, pas après.',
  },
  {
    q: 'Est-ce que la haute pression peut abîmer mon pavé ou mon béton ?',
    a: 'Pas avec la bonne méthode. On travaille au surface cleaner rotatif à pression calibrée selon le matériau, jamais à la lance nue qui laisse des zébrures. Pour le revêtement de la maison, on passe en soft wash basse pression avec détergent, jamais en haute pression.',
  },
  {
    q: 'Pourquoi ajouter du sable polymère après le lavage ?',
    a: 'Le lavage enlève inévitablement une partie du sable des joints — c\'est justement là que vivent la mousse et les graines. Si on ne rejointoie pas, les mauvaises herbes reviennent en quelques mois et les blocs commencent à bouger. Le sable polymère durcit à l\'eau, bloque les blocs et scelle le joint pour 3 à 5 ans.',
  },
  {
    q: 'Combien de temps ça prend et dois-je être présent ?',
    a: 'Environ 3 heures pour une entrée standard, une demi-journée avec sable et scellant. Vous n\'avez pas besoin d\'être là : on a besoin d\'un accès à l\'eau extérieure et que les véhicules soient sortis. On vous envoie les photos avant/après par texto.',
  },
  {
    q: 'Quel est le meilleur moment dans l\'année ?',
    a: 'De mai à octobre. Le printemps est idéal pour effacer les traces de sel et de calcium de l\'hiver, l\'automne est le meilleur moment pour appliquer le scellant avant le premier gel. Nos deux périodes de pointe sont mai-juin et septembre — réservez tôt.',
  },
  {
    q: 'Êtes-vous assurés ?',
    a: 'Oui — assurance responsabilité civile de 2 M$, CNESST à jour, et chaque succursale est tenue au même protocole et à la même garantie écrite. On vous fournit les attestations sur demande.',
  },
]

function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const update = (clientX: number) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)))
  }

  return (
    <div
      ref={ref}
      className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden cursor-col-resize select-none shadow-2xl bg-slate-800"
      onMouseDown={() => { dragging.current = true }}
      onMouseUp={() => { dragging.current = false }}
      onMouseLeave={() => { dragging.current = false }}
      onMouseMove={e => { if (dragging.current) update(e.clientX) }}
      onTouchStart={() => { dragging.current = true }}
      onTouchMove={e => update(e.touches[0].clientX)}
      onTouchEnd={() => { dragging.current = false }}
    >
      <img src={MEDIA.after} alt="Entrée de pavé uni après le lavage à pression" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={MEDIA.before} alt="Entrée de pavé uni tachée avant le lavage" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow-2xl pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-2xl flex items-center justify-center text-slate-900 text-xs font-black">
          ◀▶
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-slate-900/75 backdrop-blur text-white text-[11px] font-black uppercase tracking-[0.18em] px-3 py-1.5 rounded-lg">
        Avant
      </div>
      <div className="absolute top-4 right-4 bg-sky-500 text-white text-[11px] font-black uppercase tracking-[0.18em] px-3 py-1.5 rounded-lg">
        Après
      </div>
    </div>
  )
}

export default function DriveCleanPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [showFloat, setShowFloat] = useState(false)
  const [heroPhone, setHeroPhone] = useState('')
  const [heroSent, setHeroSent] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowFloat(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const packages = packagesFor('pave')

  return (
    <main className="bg-white">
      {/* ── Nav ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#06121F]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center">
              <Drop weight="fill" size={20} color="#fff" />
            </div>
            <div className="leading-none">
              <div className="dc-title text-white text-lg whitespace-nowrap">DriveClean<span className="text-sky-400"> Pro</span></div>
              <div className="hidden sm:block text-white/40 text-[10px] font-semibold tracking-wider uppercase mt-0.5">8 succursales au Québec</div>
            </div>
          </a>
          <div className="flex items-center gap-2.5">
            <a href="#tarifs" className="hidden md:inline-flex text-white/60 hover:text-white text-sm font-semibold px-3 transition-colors">Tarifs</a>
            <a href="#zones" className="hidden md:inline-flex text-white/60 hover:text-white text-sm font-semibold px-3 transition-colors">Territoires</a>
            <a href={PHONE_HREF} className="dc-btn dc-btn-ghost px-4 py-2.5 text-sm">
              <Phone weight="duotone" size={16} color="#38BDF8" />
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
            </a>
            <a href="#soumission" className="dc-desktop-only dc-btn dc-btn-primary px-5 py-2.5 text-sm">Mon prix en 60 s</a>
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section id="top" className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#06121F]">
        <div className="absolute inset-0 dc-mesh" />
        <img
          src={MEDIA.hero}
          alt="Entrée de pavé uni à moitié lavée à pression — DriveClean Pro"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06121F] via-[#06121F]/90 to-[#06121F]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06121F] via-transparent to-[#06121F]/60" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 w-full">
          <div className="max-w-2xl">
            <motion.div
              className="flex items-center gap-2.5 mb-6"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} weight="fill" size={15} color="#FBBF24" />)}
              </div>
              <span className="text-white/60 text-sm">4,9/5 · 1 840 avis vérifiés</span>
            </motion.div>

            <motion.h1
              className="dc-title text-white text-5xl sm:text-6xl lg:text-7xl mb-5"
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}
            >
              Votre entrée<br />
              <span className="dc-gradient">comme neuve.</span><br />
              Avant le souper.
            </motion.h1>

            <motion.p
              className="text-white/65 text-lg sm:text-xl leading-relaxed mb-7 max-w-lg"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }}
            >
              Lavage à pression spécialisé en entrées de garage. Prix fixe affiché en ligne,
              équipe sur place en 3 heures, et une entrée qui reste propre pendant des années —
              pas jusqu&apos;à la prochaine pluie.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-stretch gap-3 mb-7"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}
            >
              <a href="#tarifs" className="bg-white/5 hover:bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-5 py-3 transition-all">
                <div className="text-white/45 text-[10px] font-black uppercase tracking-[0.2em] mb-1">À partir de</div>
                <div className="dc-title text-3xl text-white">249 $</div>
              </a>
              <div className="flex items-center max-w-[15rem]">
                <span className="text-white/40 text-xs leading-snug">
                  Tout inclus, taxes en sus. Le montant que vous voyez est celui qui apparaît sur la facture.
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }}
            >
              {heroSent ? (
                <div className="inline-flex items-center gap-2.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold px-6 py-4 rounded-full text-sm mb-4">
                  <Check weight="bold" size={16} /> Parfait — on vous rappelle en moins de 15 minutes.
                </div>
              ) : (
                <form
                  onSubmit={e => { e.preventDefault(); setHeroSent(true) }}
                  className="flex flex-col sm:flex-row gap-2 max-w-lg mb-4"
                >
                  <input
                    type="tel" required value={heroPhone} onChange={e => setHeroPhone(e.target.value)}
                    placeholder="Votre téléphone"
                    className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/35 rounded-full px-5 py-3.5 text-sm focus:outline-none focus:border-sky-400 focus:bg-white/15 transition-all"
                  />
                  <button type="submit" className="dc-btn dc-btn-primary px-7 py-3.5 text-sm">
                    Rappelez-moi <ArrowRight weight="bold" size={16} />
                  </button>
                </form>
              )}
              <a href="#soumission" className="dc-btn dc-btn-ghost px-7 py-4 text-sm">
                <Sparkle weight="fill" size={16} color="#38BDF8" /> Ou calculez votre prix en 60 secondes
              </a>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-2 mt-8"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.45 }}
            >
              {[
                { icon: CurrencyDollar, label: 'Prix fixe en ligne' },
                { icon: Clock, label: 'Sur place en 3 h' },
                { icon: ShieldCheck, label: 'Assurés 2 M$' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/55 text-sm">
                  <Icon weight="duotone" size={16} color="#38BDF8" /> {label}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Bandeau stats ───────────────────────────────────── */}
      <div className="bg-sky-500">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            ['8', 'Succursales au Québec'],
            ['4 200+', 'Entrées lavées'],
            ['4,9★', 'Sur 1 840 avis'],
            ['3 h', 'Du début à la fin'],
          ].map(([v, l]) => (
            <div key={l} className="text-center">
              <div className="dc-title text-3xl sm:text-4xl text-white">{v}</div>
              <div className="text-white/75 text-[11px] font-bold uppercase tracking-wider mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Problème ────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <span className="dc-eyebrow mb-5">Ce n&apos;est pas de la saleté</span>
              <h2 className="dc-title text-4xl sm:text-5xl text-slate-900 mb-5">
                C&apos;est vivant.<br />Et ça mange votre pavé.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-7">
                Le noir sur votre entrée n&apos;est pas de la poussière — c&apos;est un biofilm d&apos;algues
                et de moisissure qui garde l&apos;humidité contre le béton. Chaque cycle de gel-dégel,
                cette eau prise dans le bloc fait éclater la surface de l&apos;intérieur.
              </p>
              <div className="space-y-3.5">
                {[
                  { icon: Leaf, t: 'Mousse et algues', d: 'Elles retiennent l\'eau et rendent l\'entrée glissante à l\'automne.' },
                  { icon: WarningOctagon, t: 'Sel et calcium', d: 'Ils cristallisent dans les pores et écaillent la surface année après année.' },
                  { icon: Drop, t: 'Joints vidés', d: 'Sans sable, les blocs bougent, s\'affaissent et laissent passer les mauvaises herbes.' },
                ].map(({ icon: Icon, t, d }) => (
                  <div key={t} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center flex-shrink-0">
                      <Icon weight="duotone" size={20} color="#0EA5E9" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{t}</div>
                      <div className="text-slate-500 text-sm">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-slate-50 border-l-4 border-sky-500 rounded-r-2xl p-5">
                <p className="text-slate-700 text-sm leading-relaxed">
                  <strong className="text-slate-900">Le calcul est simple.</strong> Refaire une entrée
                  de pavé uni coûte entre 12 000 $ et 20 000 $. L&apos;entretenir aux 2 ou 3 ans
                  coûte une fraction de ça — et l&apos;entrée ne se rend jamais au point de non-retour.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <BeforeAfter />
              <p className="text-center text-slate-400 text-xs mt-3">
                Glissez pour voir la différence — entrée de 640 pi², Boucherville, forfait Lavage + joints
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tarifs ──────────────────────────────────────────── */}
      <section id="tarifs" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            <span className="dc-eyebrow mb-4">Tarifs publics</span>
            <h2 className="dc-title text-4xl sm:text-5xl text-slate-900 mb-4">
              Les prix sont sur le site.<br />
              <span className="dc-gradient">Pas dans un courriel dans 3 jours.</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Montants pour une entrée de 1 à 2 voitures (jusqu&apos;à 500 pi²).
              Le calculateur ajuste selon votre superficie réelle.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {packages.map((p, i) => {
              const price = priceFor(p.base, 's')!
              return (
                <motion.div
                  key={p.id}
                  className={`relative rounded-3xl overflow-hidden bg-white dc-card-lift flex flex-col ${
                    p.highlight ? 'ring-2 ring-sky-500 shadow-2xl shadow-sky-500/15' : 'border border-slate-200'
                  }`}
                  initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}
                >
                  {p.badge && (
                    <div className="bg-sky-500 text-white text-[11px] font-black uppercase tracking-[0.2em] text-center py-2.5">
                      {p.badge}
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="pb-5 mb-5 border-b border-slate-100">
                      <h3 className="dc-title text-2xl text-slate-900">{p.name}</h3>
                      <p className="text-slate-500 text-sm mt-1">{p.tagline}</p>
                      <div className="dc-title text-5xl text-slate-900 mt-4">{formatPrice(price)}</div>
                      <div className="flex gap-2 mt-3 flex-wrap">
                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">Tout inclus</span>
                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">Une seule visite</span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 flex-1">
                      {p.includes.map((item, j) => (
                        <li key={j} className="flex gap-3 items-start">
                          <Check weight="bold" size={15} color="#0EA5E9" className="flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600 text-sm leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 mb-5">
                      <ShieldCheck weight="duotone" size={17} color="#0EA5E9" />
                      <span className="text-sm font-bold text-slate-800">{p.guarantee}</span>
                    </div>

                    <a
                      href="#soumission"
                      className={`dc-btn w-full py-4 text-sm ${p.highlight ? 'dc-btn-primary' : 'dc-btn-soft'}`}
                    >
                      Voir mon prix exact <ArrowRight weight="bold" size={16} />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Superficies */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 mb-5">
            <div className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
              Ajustement selon la superficie — forfait Lavage
            </div>
            <div className="grid sm:grid-cols-4 gap-3">
              {SIZES.map(s => (
                <div key={s.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="font-bold text-slate-900 text-sm">{s.label}</div>
                  <div className="text-slate-400 text-xs mb-2">{s.sub}</div>
                  <div className="dc-title text-2xl text-sky-600">
                    {s.factor ? formatPrice(priceFor(249, s.id)!) : 'Sur mesure'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Options */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6">
            <div className="flex items-baseline justify-between flex-wrap gap-2 mb-4">
              <div className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                Options — ajoutées au même passage
              </div>
              <div className="text-xs text-slate-500">Aucun second frais de déplacement</div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ADDONS.map(x => (
                <div key={x.id} className="flex items-start justify-between gap-3 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{x.label}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{x.sub}</div>
                  </div>
                  <div className="dc-title text-lg text-sky-600 whitespace-nowrap">+ {formatPrice(x.price)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Processus ───────────────────────────────────────── */}
      <section className="py-20 bg-[#06121F] dc-mesh">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            className="dc-title text-4xl sm:text-5xl text-white text-center mb-14"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            Trois étapes. <span className="dc-gradient">Une demi-journée.</span>
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Sparkle, n: '01', t: 'Vous calculez votre prix', d: 'Soixante secondes sur le site, sans visite préalable et sans attendre un vendeur. Le montant est bloqué 60 jours.' },
              { icon: Truck, n: '02', t: 'L\'équipe se présente', d: 'Deux techniciens, surface cleaner rotatif, eau et électricité autonomes. Vous n\'avez qu\'à sortir les véhicules.' },
              { icon: CalendarCheck, n: '03', t: 'Vous recevez les photos', d: 'Avant/après par texto le jour même. Paiement seulement une fois que vous avez vu le résultat.' },
            ].map(({ icon: Icon, n, t, d }, i) => (
              <motion.div
                key={n}
                className="bg-white/[0.04] border border-white/10 rounded-3xl p-7"
                initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/15 flex items-center justify-center">
                    <Icon weight="duotone" size={24} color="#38BDF8" />
                  </div>
                  <span className="dc-title text-3xl text-white/15">{n}</span>
                </div>
                <h3 className="dc-title text-xl text-white mb-2">{t}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formulaire ──────────────────────────────────────── */}
      <section id="soumission" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-[0.85fr_1fr] gap-12 items-start">
            <motion.div
              className="lg:sticky lg:top-24"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <span className="dc-eyebrow mb-5">Soumission instantanée</span>
              <h2 className="dc-title text-4xl sm:text-5xl text-slate-900 mb-5">
                Votre prix.<br /><span className="dc-gradient">Tout de suite.</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Cinq questions, aucune visite préalable, aucun dépôt. Vous voyez le montant grandir
                en temps réel pendant que vous répondez — et il est bloqué 60 jours.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { icon: CurrencyDollar, t: 'Prix affiché, pas négocié', d: 'Le même barème pour tout le monde, dans les 8 succursales.' },
                  { icon: Clock, t: 'Rappel en moins de 15 minutes', d: 'Du lundi au samedi, de 7 h à 20 h.' },
                  { icon: ShieldCheck, t: 'Aucun engagement', d: 'Pas de carte de crédit, pas de frais d\'annulation.' },
                ].map(({ icon: Icon, t, d }) => (
                  <div key={t} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                      <Icon weight="duotone" size={19} color="#0EA5E9" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{t}</div>
                      <div className="text-slate-500 text-sm">{d}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-sky-200 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="relative w-2.5 h-2.5 rounded-full bg-sky-500 text-sky-500 dc-ping" />
                  <span className="font-bold text-slate-900 text-sm">Saison de pointe</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Mai, juin et septembre se remplissent 3 à 4 semaines d&apos;avance dans la plupart
                  des territoires. Réserver maintenant vous garde le choix de la date.
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-[#06121F] p-5 text-center">
                <div className="text-white/50 text-sm mb-3">Vous préférez parler à quelqu&apos;un ?</div>
                <a href={PHONE_HREF} className="dc-btn bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 text-sm">
                  <Phone weight="duotone" size={16} color="#0EA5E9" /> {PHONE_DISPLAY}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
            >
              <QuoteForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Avis ────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            <span className="dc-eyebrow dc-eyebrow-center mb-4">1 840 avis</span>
            <h2 className="dc-title text-4xl sm:text-5xl text-slate-900">
              Ce que les voisins en disent
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={r.name}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-6 relative dc-card-lift"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}
              >
                <Quotes weight="duotone" size={34} color="rgba(14,165,233,0.12)" className="absolute top-5 right-5" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(r.stars)].map((_, j) => <Star key={j} weight="fill" size={14} color="#FBBF24" />)}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">« {r.text} »</p>
                <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
                  <div className="w-9 h-9 rounded-full bg-sky-100 flex items-center justify-center dc-title text-sky-600 text-sm">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{r.name}</div>
                    <div className="text-slate-400 text-xs">{r.city}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Territoires ─────────────────────────────────────── */}
      <section id="zones" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            <span className="dc-eyebrow dc-eyebrow-center mb-4">Réseau DriveClean Pro</span>
            <h2 className="dc-title text-4xl sm:text-5xl text-slate-900 mb-4">
              Huit succursales.<br /><span className="dc-gradient">Un seul standard.</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Même équipement, même protocole, même garantie écrite — que vous soyez à Brossard
              ou à Shawinigan. Votre demande est acheminée à l&apos;équipe la plus proche.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRANCHES.map((b, i) => (
              <motion.div
                key={b.city}
                className="bg-white border border-slate-200 rounded-2xl p-5 dc-card-lift"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }} viewport={{ once: true }}
              >
                <MapPin weight="duotone" size={20} color="#0EA5E9" className="mb-3" />
                <div className="dc-title text-lg text-slate-900">{b.city}</div>
                <div className="text-slate-500 text-xs mt-1 leading-snug">{b.zone}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <motion.h2
            className="dc-title text-4xl sm:text-5xl text-slate-900 text-center mb-10"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            Les questions qu&apos;on reçoit
          </motion.h2>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <div key={i} className="bg-slate-50 border-2 border-slate-100 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-5 px-6 py-5 text-left hover:bg-slate-100/60 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">{f.q}</span>
                  <span className={`text-sky-500 dc-title text-2xl flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 pt-4 border-t border-slate-200 text-slate-600 text-sm leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ───────────────────────────────────────── */}
      <section className="py-20 bg-[#06121F] dc-mesh text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="dc-title text-4xl sm:text-5xl text-white mb-5">
            Votre entrée a l&apos;air de son âge.<br />
            <span className="dc-gradient">Ça se règle cette semaine.</span>
          </h2>
          <p className="text-white/50 text-lg mb-9">
            Soixante secondes pour obtenir votre prix. Aucun vendeur, aucune visite, aucun engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#soumission" className="dc-btn dc-btn-primary px-9 py-4 text-base">
              Calculer mon prix <ArrowRight weight="bold" size={18} />
            </a>
            <a href={PHONE_HREF} className="dc-btn dc-btn-ghost px-9 py-4 text-base">
              <Phone weight="duotone" size={18} color="#38BDF8" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* ── Pied de page ────────────────────────────────────── */}
      <footer className="bg-[#040D17] border-t border-white/8 py-10 pb-24 sm:pb-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center">
              <Drop weight="fill" size={17} color="#fff" />
            </div>
            <span className="dc-title text-white">DriveClean<span className="text-sky-400"> Pro</span></span>
          </div>
          <p className="text-white/25 text-xs text-center">
            Maquette de présentation · Lavage à pression résidentiel · 8 succursales au Québec
          </p>
          <a href={PHONE_HREF} className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-1.5">
            <Phone weight="duotone" size={14} color="#0EA5E9" /> {PHONE_DISPLAY}
          </a>
        </div>
      </footer>

      {/* ── CTA flottant desktop ────────────────────────────── */}
      <AnimatePresence>
        {showFloat && (
          <motion.a
            href="#soumission"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="dc-desktop-only fixed bottom-6 right-6 z-50 dc-btn dc-btn-primary px-6 py-4 text-sm"
          >
            <Sparkle weight="fill" size={16} /> Mon prix en 60 s
          </motion.a>
        )}
      </AnimatePresence>

      {/* ── Barre mobile ────────────────────────────────────── */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-[#06121F]/97 backdrop-blur-md border-t border-white/12 px-4 py-3 flex gap-3">
        <a href={PHONE_HREF} className="dc-btn dc-btn-ghost flex-1 py-3.5 text-sm">
          <Phone weight="duotone" size={16} color="#38BDF8" /> Appeler
        </a>
        <a href="#soumission" className="dc-btn dc-btn-primary flex-[1.5] py-3.5 text-sm">
          Ma soumission
        </a>
      </div>
    </main>
  )
}
