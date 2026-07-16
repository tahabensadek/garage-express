import { GppWordmark } from './GppMark'
import { TelLink } from './GppCta'

const colTitle =
  'font-gpp-mono text-[11px] uppercase tracking-[0.2em] text-gpp-ink-soft'

export default function GppFooter() {
  return (
    <footer className="border-t-2 border-gpp-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <GppWordmark />
          <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-gpp-ink-soft">
            Division industrielle de Garage Express, dédiée aux revêtements de
            sol de grande superficie.
          </p>
        </div>
        <div>
          <p className={colTitle}>Coordonnées</p>
          <p className="mt-4">
            <TelLink />
          </p>
          <a
            href="mailto:info@garagexpress.ca"
            className="mt-2 block font-gpp-mono text-sm text-gpp-ink underline decoration-gpp-line underline-offset-4 transition-colors hover:text-gpp-blue hover:decoration-gpp-blue"
          >
            info@garagexpress.ca
          </a>
        </div>
        <div>
          <p className={colTitle}>Zone desservie</p>
          <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-gpp-ink-soft">
            Grand Montréal, Rive-Sud, Laval. Interventions partout au Québec
            selon l&apos;envergure du projet.
          </p>
        </div>
        <div>
          <p className={colTitle}>Dossier</p>
          <ul className="mt-4 space-y-2">
            {[
              ['#systemes', 'Systèmes'],
              ['#secteurs', 'Secteurs'],
              ['#processus', 'Processus'],
              ['#finis', 'Finis'],
              ['#soumission', 'Soumission'],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm text-gpp-ink-soft transition-colors hover:text-gpp-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gpp-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 md:px-8">
          <p className="font-gpp-mono text-[11px] tracking-[0.08em] text-gpp-ink-soft">
            © 2026 Grands Projets de Planchers inc. Tous droits réservés.
          </p>
          <p className="font-gpp-mono text-[11px] uppercase tracking-[0.14em] text-gpp-ink-soft">
            Entrepreneur licencié RBQ
          </p>
        </div>
      </div>
    </footer>
  )
}
