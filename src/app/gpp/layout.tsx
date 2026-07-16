import type { Metadata } from 'next'
import '../globals.css'
import './gpp.css'
import { gppFontClasses } from '../fonts'

const SITE_URL = 'https://garagexpress.ca'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'GPP · Grands Projets de Planchers | Planchers industriels au Québec',
  description:
    'Systèmes de revêtement de sol industriel haute performance : époxy 100 % solides, polyaspartique, polyuréthane-ciment. Entrepôts, usines et stationnements de 5 000 à 100 000+ pi². Soumission chiffrée en 48 h.',
  alternates: { canonical: `${SITE_URL}/gpp` },
  openGraph: {
    title: 'GPP · Grands Projets de Planchers',
    description:
      'Planchers industriels haute performance pour entrepreneurs généraux et gestionnaires de bâtiments. De 5 000 à 100 000+ pi², partout au Québec.',
    url: `${SITE_URL}/gpp`,
    siteName: 'Grands Projets de Planchers',
    locale: 'fr_CA',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Grands Projets de Planchers inc.',
  alternateName: 'GPP',
  description:
    'Division industrielle spécialisée en revêtements de sol haute performance : époxy 100 % solides, polyaspartique, polyuréthane-ciment et densification de dalles.',
  telephone: '+1-450-800-1570',
  email: 'info@garagexpress.ca',
  url: `${SITE_URL}/gpp`,
  parentOrganization: { '@type': 'Organization', name: 'Garage Express' },
  areaServed: ['Montréal', 'Rive-Sud', 'Laval', 'Québec'],
  knowsAbout: [
    'plancher époxy industriel',
    'polyaspartique',
    'polyuréthane-ciment',
    'préparation de surface au diamant',
    'densification de dalle de béton',
  ],
}

export default function GppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={gppFontClasses}>
      <body className="gpp-scope font-gpp bg-gpp-paper text-gpp-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
