import Image from 'next/image'

export function SwaroopLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className={`brand-lockup ${compact ? 'brand-lockup-compact' : 'brand-lockup-full'}`} aria-label="Swaroop home">
      <span className="brand-mark"><Image src="/swaroop-logo-crop.png" width={900} height={768} alt="" priority={!compact} /></span>
      <span className="brand-wordmark">Swaroop</span>
    </a>
  )
}
