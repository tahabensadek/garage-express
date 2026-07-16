import { GppMark } from './GppMark'

const ITEMS = [
  {
    lead: 'Entrepreneur licencié RBQ',
    text: 'Travaux exécutés sous licence, attestations à jour versées au dossier.',
  },
  {
    lead: 'Prévention CNESST',
    text: 'Programme de prévention spécifique au chantier, remis avant mobilisation.',
  },
  {
    lead: 'Assurances de chantier',
    text: "Responsabilité civile et couvertures exigées par le donneur d'ouvrage.",
  },
  {
    lead: 'Documentation complète',
    text: 'Fiches techniques des systèmes, devis types et plans de marquage fournis à la soumission.',
  },
  {
    lead: 'Garantie écrite',
    text: 'Sur le système complet, préparation incluse. Pas seulement sur le produit.',
  },
]

const DOSSIER_ROWS = [
  ['PROJET', 'Centre de distribution (exemple)'],
  ['SUPERFICIE', '62 500 pi²'],
  ['SYSTÈME', 'époxy 100 % solides + scellant'],
  ['PHASAGE', '4 zones · nuits et fins de semaine'],
  ['DOCUMENTS', 'fiches techniques · marquage · garantie'],
]

export default function GppCompliance() {
  return (
    <section className="border-t border-gpp-line py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="max-w-xl font-gpp text-4xl font-extrabold leading-none tracking-tighter md:text-5xl">
            Un dossier complet, dès la soumission.
          </h2>
          <p className="mt-6 max-w-[55ch] text-base leading-relaxed text-gpp-ink-soft">
            Tout ce que votre chargé de projet doit verser au devis, sans courir
            après les documents.
          </p>
          <ul className="mt-10">
            {ITEMS.map((it) => (
              <li key={it.lead} className="border-t border-gpp-line py-5 last:border-b">
                <p className="font-gpp text-lg font-bold tracking-tight">{it.lead}</p>
                <p className="mt-1 text-sm leading-relaxed text-gpp-ink-soft">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Cartouche : gabarit du dossier remis avec chaque soumission */}
        <aside className="border-2 border-gpp-ink bg-gpp-paper" aria-label="Gabarit de dossier de soumission">
          <div className="flex items-center justify-between border-b-2 border-gpp-ink px-6 py-5">
            <GppMark size={34} />
            <p className="font-gpp-mono text-[11px] uppercase tracking-[0.2em] text-gpp-ink">
              Gabarit · dossier de soumission
            </p>
          </div>
          <dl>
            {DOSSIER_ROWS.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[140px_1fr] gap-4 border-b border-gpp-line px-6 py-4 last:border-b-0"
              >
                <dt className="font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-ink-soft">
                  {k}
                </dt>
                <dd className="font-gpp-mono text-[12px] text-gpp-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="border-t-2 border-gpp-ink px-6 py-4">
            <p className="font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-blue">
              Remis en 48 h avec échantillons physiques
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
