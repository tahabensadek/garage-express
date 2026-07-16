'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

// CTA primaire « Planifier votre projet » : bloc cadré carré, fond encre,
// balayage outremer au hover, aimanté au curseur (pointer fine seulement).
export function CtaPlanifier({
  href = '#soumission',
  small = false,
}: {
  href?: string
  small?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 200, damping: 18 })
  const sy = useSpring(my, { stiffness: 200, damping: 18 })
  const reduce = useReducedMotion()

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const r = ref.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block"
    >
      <Link
        href={href}
        className={`group relative inline-flex items-center gap-3 overflow-hidden border border-gpp-ink bg-gpp-ink active:scale-[0.98] transition-transform ${
          small ? 'px-4 py-2' : 'px-7 py-4'
        }`}
      >
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-gpp-blue transition-transform duration-300 ease-out group-hover:translate-x-0 motion-reduce:transition-none"
        />
        <span
          className={`relative z-10 whitespace-nowrap font-gpp font-semibold tracking-tight text-gpp-paper ${
            small ? 'text-sm' : 'text-base'
          }`}
        >
          Planifier votre projet
        </span>
        <svg
          className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          width={small ? 14 : 17}
          height={small ? 14 : 17}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
        >
          <path
            d="M1 8 H14 M9 3 L14 8 L9 13"
            stroke="#F5F5F1"
            strokeWidth="1.6"
          />
        </svg>
      </Link>
    </motion.div>
  )
}

// CTA secondaire « Explorer les systèmes » : lien inline souligné, flèche
// descendante. Hero seulement.
export function CtaExplorer() {
  return (
    <a
      href="#systemes"
      className="group inline-flex items-center gap-2 font-gpp font-medium text-gpp-ink underline underline-offset-8 decoration-gpp-line hover:decoration-gpp-blue transition-colors"
    >
      Explorer les systèmes
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none"
      >
        <path
          d="M8 1 V14 M3 9 L8 14 L13 9"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </a>
  )
}

// CTA d'appel : numéro en mono, soulignement décalé.
export function TelLink({ className = '' }: { className?: string }) {
  return (
    <a
      href="tel:+14508001570"
      className={`font-gpp-mono text-sm tracking-wide text-gpp-ink hover:text-gpp-blue underline underline-offset-4 decoration-gpp-line hover:decoration-gpp-blue transition-colors whitespace-nowrap ${className}`}
    >
      450 800-1570
    </a>
  )
}
