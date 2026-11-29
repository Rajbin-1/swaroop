import Image from 'next/image'

export function SwaroopLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="Swaroop home"
      className="inline-flex items-center shrink-0 rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0e8a4e]"
    >
      <Image
        src="/swaroop-logo-crop.png"
        alt="Swaroop Find your Swarupa"
        width={900}
        height={760}
        priority={!compact}
        referrerPolicy="no-referrer"
        className={
          compact
            ? 'h-9 w-auto object-contain mix-blend-multiply'
            : 'h-11 md:h-12 w-auto object-contain mix-blend-multiply'
        }
      />
    </a>
  )
}
