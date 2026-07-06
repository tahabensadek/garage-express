import '../globals.css'
import { fontClasses } from '../fonts'

export const metadata = { title: 'Animation Showcase — Garage Express' }

export default function AnimationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body>{children}</body>
    </html>
  )
}
