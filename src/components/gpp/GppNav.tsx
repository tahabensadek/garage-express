'use client'

import Link from 'next/link'
import { GppWordmark } from './GppMark'
import { CtaPlanifier, TelLink } from './GppCta'

const links = [
  { href: '#systemes', label: 'Systèmes' },
  { href: '#secteurs', label: 'Secteurs' },
  { href: '#processus', label: 'Processus' },
  { href: '#finis', label: 'Finis' },
]

export default function GppNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gpp-line bg-gpp-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 md:h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="#top" aria-label="GPP, retour en haut">
          <span className="sm:hidden">
            <GppWordmark compact />
          </span>
          <span className="hidden sm:block">
            <GppWordmark />
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-9" aria-label="Sections">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-gpp text-sm font-medium text-gpp-ink-soft hover:text-gpp-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <TelLink className="hidden sm:inline" />
          <CtaPlanifier small />
        </div>
      </div>
    </header>
  )
}
