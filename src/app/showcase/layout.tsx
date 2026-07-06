import '../globals.css'
import { fontClasses } from '../fonts'

export const metadata = { title: 'Showcase — Garage Express' }

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body>{children}</body>
    </html>
  )
}
