export function SwaroopLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className={`brand-lockup ${compact ? 'brand-lockup-compact' : 'brand-lockup-full'}`} aria-label="Swaroop home">
      <span className="brand-wordmark">Swaroop</span>
    </a>
  )
}
