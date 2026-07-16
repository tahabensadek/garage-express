'use client'

import { useState } from 'react'
import { TelLink } from './GppCta'

const inputCls =
  'w-full border border-gpp-line bg-white px-3 py-2.5 text-sm text-gpp-ink placeholder:text-gpp-ink-soft/50 focus:border-gpp-blue focus:outline-none focus:ring-1 focus:ring-gpp-blue'
const labelCls =
  'mb-1.5 block font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-ink-soft'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function GppLeadForm() {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const res = await fetch('/api/gpp-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="soumission" className="border-t border-gpp-line bg-gpp-paper-2 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="font-gpp-mono text-[11px] uppercase tracking-[0.2em] text-gpp-blue">
            Soumission
          </p>
          <h2 className="mt-4 max-w-xl font-gpp text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
            Parlez-nous de votre chantier.
          </h2>
          <p className="mt-6 max-w-[55ch] text-base leading-relaxed text-gpp-ink-soft">
            Plans, superficie, échéancier : envoyez ce que vous avez. Un chargé
            de projet vous rappelle en moins de 24 h ouvrables.
          </p>
          <div className="mt-12 border-t border-gpp-line pt-8">
            <p className="font-gpp-mono text-[11px] uppercase tracking-[0.2em] text-gpp-ink-soft">
              Ligne directe
            </p>
            <p className="mt-3">
              <TelLink className="!text-2xl" />
            </p>
            <p className="mt-2 text-sm text-gpp-ink-soft">
              Du lundi au vendredi, 7 h à 18 h.
            </p>
          </div>
        </div>

        {status === 'sent' ? (
          <div className="border-2 border-gpp-blue bg-gpp-paper p-10">
            <p className="font-gpp-mono text-[12px] uppercase tracking-[0.24em] text-gpp-blue">
              Demande reçue
            </p>
            <p className="mt-5 font-gpp text-2xl font-bold tracking-tight">
              Votre dossier est entre les mains d&apos;un chargé de projet.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gpp-ink-soft">
              Rappel en moins de 24 h ouvrables au numéro fourni. Pour une
              urgence de chantier, appelez la ligne directe.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="border border-gpp-ink bg-gpp-paper p-6 md:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="gpp-name" className={labelCls}>
                  Nom complet *
                </label>
                <input id="gpp-name" name="name" required autoComplete="name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="gpp-company" className={labelCls}>
                  Entreprise
                </label>
                <input id="gpp-company" name="company" autoComplete="organization" className={inputCls} />
              </div>
              <div>
                <label htmlFor="gpp-email" className={labelCls}>
                  Courriel *
                </label>
                <input id="gpp-email" name="email" type="email" required autoComplete="email" className={inputCls} />
              </div>
              <div>
                <label htmlFor="gpp-phone" className={labelCls}>
                  Téléphone *
                </label>
                <input id="gpp-phone" name="phone" type="tel" required autoComplete="tel" className={inputCls} />
              </div>
              <div>
                <label htmlFor="gpp-city" className={labelCls}>
                  Ville du chantier
                </label>
                <input id="gpp-city" name="city" className={inputCls} />
              </div>
              <div>
                <label htmlFor="gpp-area" className={labelCls}>
                  Superficie approximative
                </label>
                <select id="gpp-area" name="area" className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Choisir
                  </option>
                  <option>Moins de 5 000 pi²</option>
                  <option>5 000 à 20 000 pi²</option>
                  <option>20 000 à 50 000 pi²</option>
                  <option>50 000 pi² et plus</option>
                </select>
              </div>
              <div>
                <label htmlFor="gpp-building" className={labelCls}>
                  Type de bâtiment
                </label>
                <select id="gpp-building" name="building" className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Choisir
                  </option>
                  <option>Entrepôt / logistique</option>
                  <option>Agroalimentaire</option>
                  <option>Manufacturier</option>
                  <option>Stationnement</option>
                  <option>Commercial / institutionnel</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label htmlFor="gpp-timeline" className={labelCls}>
                  Échéancier
                </label>
                <select id="gpp-timeline" name="timeline" className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Choisir
                  </option>
                  <option>Moins de 1 mois</option>
                  <option>1 à 3 mois</option>
                  <option>3 à 6 mois</option>
                  <option>Budgétisation / appel d&apos;offres</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="gpp-message" className={labelCls}>
                  Notes sur le projet
                </label>
                <textarea
                  id="gpp-message"
                  name="message"
                  rows={4}
                  placeholder="État de la dalle, contraintes d'horaire, exigences du devis..."
                  className={inputCls}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group relative mt-7 w-full overflow-hidden border border-gpp-ink bg-gpp-ink py-4 transition-transform active:scale-[0.99] disabled:opacity-70"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gpp-blue transition-transform duration-300 ease-out group-hover:translate-x-0 motion-reduce:transition-none"
              />
              <span className="relative z-10 font-gpp text-base font-semibold tracking-tight text-gpp-paper">
                {status === 'sending' ? 'Envoi en cours...' : 'Envoyer la demande'}
              </span>
            </button>
            {status === 'error' && (
              <p className="mt-3 text-sm text-gpp-blue" role="alert">
                L&apos;envoi a échoué. Appelez-nous directement au 450 800-1570.
              </p>
            )}
            <p className="mt-4 text-center font-gpp-mono text-[10px] uppercase tracking-[0.12em] text-gpp-ink-soft">
              Réponse en moins de 24 h ouvrables · soumission chiffrée en 48 h
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
