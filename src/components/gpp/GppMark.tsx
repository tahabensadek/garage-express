// Monogramme GPP : trois couches de plancher en axonométrie, la couche
// structurale outremer au sommet. Se lit encore à 16 px (favicon-safe).
export function GppMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <path d="M22 2 L40 11 L22 20 L4 11 Z" fill="#2447C5" />
      <path d="M22 15 L40 24 L22 33 L4 24 Z" fill="#16191E" />
      <path d="M22 28 L40 37 L22 46 L4 37 Z" fill="#16191E" opacity="0.45" />
    </svg>
  )
}

export function GppWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <GppMark size={compact ? 30 : 38} />
      <span className="flex flex-col leading-none">
        <span className="font-gpp font-extrabold tracking-tight text-gpp-ink text-xl">
          GPP
        </span>
        {!compact && (
          <span className="font-gpp-mono text-[9px] tracking-[0.18em] text-gpp-ink-soft mt-1 uppercase">
            Grands Projets de Planchers
          </span>
        )}
      </span>
    </span>
  )
}
