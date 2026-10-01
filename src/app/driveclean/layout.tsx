import type { Metadata } from 'next'
import '../globals.css'
import './driveclean.css'
import { fontClasses } from '../fonts'

export const metadata: Metadata = {
  title: 'DriveClean Pro | Lavage à pression d\'entrée de garage — 8 succursales au Québec',
  description:
    "Votre entrée comme neuve en une demi-journée. Lavage à pression, sable polymère et scellant pour pavé uni, asphalte et béton. Prix fixe affiché en ligne dès 249$. 8 succursales au Québec.",
  robots: { index: false, follow: false },
}

export default function DriveCleanLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body className="dc">{children}</body>
    </html>
  )
}
