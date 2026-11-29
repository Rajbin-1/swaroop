export function SwaroopLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className={`brand-lockup ${compact ? 'brand-lockup-compact' : 'brand-lockup-full'}`} aria-label="Swaroop home">
      {compact ? <svg className="brand-mark" viewBox="0 0 64 64" role="img" aria-label="Swaroop lotus mark">
        <path d="M32 4C25 17 13 22 13 34c0 7 4 12 11 14-4-8-1-16 8-23 9 7 12 15 8 23 7-2 11-7 11-14C51 22 39 17 32 4Z" fill="#0A683B" />
        <path d="M32 13c-2 9-9 13-9 21 0 4 2 7 5 9-2-7 0-13 4-17 4 4 6 10 4 17 3-2 5-5 5-9 0-8-7-12-9-21Z" fill="#fff" />
        <path d="M12 32c-2 12 4 20 16 21-7-4-10-10-11-18 7 2 12 6 15 13 1-9-6-15-20-16ZM52 32c2 12-4 20-16 21 7-4 10-10 11-18-7 2-12 6-15 13-1-9 6-15 20-16Z" fill="#0E8A4E" />
        <path d="M14 52c7 1 12 4 18 8 6-4 11-7 18-8M19 56l-4 5m11-2-2 4m19-7 4 5m-11-2 2 4" fill="none" stroke="#0A683B" strokeWidth="2" strokeLinecap="round" className="vein-line" />
        <path d="M13 36c3 7 8 11 16 13M51 36c-3 7-8 11-16 13" fill="none" stroke="#881337" strokeWidth="2" strokeLinecap="round" />
      </svg> : <img className="brand-image" src="/swaroop-logo-crop.png" alt="Swaroop — Find your Swaroopa" />}
    </a>
  )
}
