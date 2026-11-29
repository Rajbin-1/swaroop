'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  AtSign,
  Camera,
  Check,
  ChevronDown,
  Copy,
  Droplets,
  LockKeyhole,
  MessageCircle,
  ScanFace,
  Send,
  Share2,
  ShieldCheck,
  Sun,
  UserRound,
  X,
} from 'lucide-react'
import { SwaroopLogo } from '@/components/swaroop-logo'

type SkinType = 'Oily' | 'Dry' | 'Combination' | 'Sensitive'
const skinTypes: SkinType[] = ['Oily', 'Dry', 'Combination', 'Sensitive']

const highlights = [
  {
    title: 'Weather aware',
    description: 'Adapts to daily UV, dust, and humidity',
    icon: Sun,
    iconTone: 'bg-[#edf7f0] text-[#0a683b]',
  },
  {
    title: 'NPR friendly',
    description: 'Plan routines around your real budget',
    icon: Droplets,
    iconTone: 'bg-[#fbf0f2] text-[#881337]',
  },
  {
    title: 'Private checks',
    description: 'Notice gentle skin changes just for you',
    icon: ScanFace,
    iconTone: 'bg-[#f6f3e8] text-[#6d6628]',
  },
] as const

const faqItems = [
  {
    question: 'What is Swaroop',
    answer:
      'Swaroop is a personal skincare companion shaped around Nepal’s weather, your skin type, and everyday NPR budgets',
  },
  {
    question: 'How does weather guide my routine',
    answer:
      'Daily shifts in UV, dust, and humidity adjust what your skin needs each morning and night',
  },
  {
    question: 'When does early access open',
    answer:
      'We are inviting early members in small waves and will email you as soon as your spot is ready',
  },
  {
    question: 'Is my skin profile kept private',
    answer:
      'Yes Your email, Instagram handle, and skin type stay completely private and are never shared',
  },
  {
    question: 'Does it work for sensitive skin',
    answer:
      'Yes Select your exact skin type below so every routine stays gentle and suitable',
  },
] as const

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-24 mx-auto max-w-[820px] px-6 md:px-10 py-14 md:py-18"
    >
      <div className="scroll-reveal text-center mb-9">
        <p className="text-[13px] font-bold tracking-[0.06em] text-[#881337] mb-2">
          Common questions
        </p>
        <h2
          id="faq-title"
          className="text-[clamp(1.85rem,3.5vw,2.6rem)] font-black tracking-[-0.03em] leading-[1.1] text-[#0b2218] text-balance"
        >
          Everything you need to know
        </h2>
      </div>

      <div className="space-y-3">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index
          const panelId = `faq-panel-${index}`
          return (
            <div
              key={item.question}
              style={{ transitionDelay: `${index * 45}ms` }}
              className="scroll-reveal"
            >
              <div
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-[#881337]/30 bg-[#fdf8f9] shadow-[0_10px_28px_-18px_rgba(136,19,55,0.2)]'
                    : 'border-[#e3eee8] bg-white hover:border-[#c2dccb]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === index ? null : index))
                  }
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#881337]"
                >
                  <span className="text-[16px] sm:text-[17px] font-bold tracking-[-0.01em] text-[#0b2218]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? 'rotate-180 bg-[#fbf0f2] text-[#881337]'
                        : 'rotate-0 bg-[#f4faf7] text-[#0a683b]'
                    }`}
                  >
                    <ChevronDown size={17} />
                  </span>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pt-0 text-[15px] leading-[1.65] text-[#52685c]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function getCleanInviteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configured) {
    return configured.replace(/\/+$/, '')
  }
  if (typeof window !== 'undefined') {
    return window.location.origin
  }
  return ''
}

function ShareInviteModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [copiedLink, setCopiedLink] = useState(false)
  const [igCopied, setIgCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const inviteUrl = getCleanInviteUrl()
  const shareMessage = 'Join me on Swaroop'
  const fullInviteText = inviteUrl
    ? `${shareMessage} ${inviteUrl}`
    : shareMessage

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(fullInviteText)}`
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(shareMessage)}`
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(inviteUrl)}`

  async function copyText(textToCopy: string, mode: 'link' | 'instagram') {
    let success = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy)
        success = true
      }
    } catch {
      success = false
    }
    if (!success) {
      success = copyTextFallback(textToCopy)
    }
    if (success) {
      if (mode === 'instagram') {
        setIgCopied(true)
        window.setTimeout(() => setIgCopied(false), 3000)
      } else {
        setCopiedLink(true)
        window.setTimeout(() => setCopiedLink(false), 2200)
      }
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 sm:p-6"
    >
      {/* Frosted Backdrop */}
      <button
        type="button"
        aria-label="Close share dialog"
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-[#0b2218]/40 backdrop-blur-md"
      />

      {/* Spring-Animated Share Card */}
      <div className="animate-sheet-in relative z-10 w-full max-w-[390px] rounded-3xl border border-[#ead4da] bg-white p-6 text-left shadow-[0_28px_80px_-18px_rgba(11,34,24,0.32)]">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#f1ecee]">
          <div className="flex items-center gap-3">
            <SwaroopLogo compact />
            <h4
              id="share-modal-title"
              className="text-[18px] font-black tracking-[-0.02em] text-[#0b2218]"
            >
              Share Swaroop
            </h4>
          </div>
          <button
            type="button"
            aria-label="Close share dialog"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3eee8] bg-[#f8fbf9] text-[#52685c] transition-all hover:border-[#881337]/40 hover:bg-[#fbf0f2] hover:text-[#881337] active:scale-95"
          >
            <X size={16} />
          </button>
        </div>

        {/* Staggered Share App Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => copyText(fullInviteText, 'instagram')}
            style={{ animationDelay: '50ms' }}
            className="animate-tile-in group flex items-center gap-3 rounded-2xl border border-[#ebd0d8] bg-[#fdf7f8] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#881337] active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#881337] text-white transition-transform duration-200 group-hover:scale-105">
              <Camera size={17} />
            </span>
            <span className="text-[14px] font-bold text-[#0b2218]">
              Instagram
            </span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ animationDelay: '100ms' }}
            className="animate-tile-in group flex items-center gap-3 rounded-2xl border border-[#d5e9dd] bg-[#f4faf6] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a683b] active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0a683b] text-white transition-transform duration-200 group-hover:scale-105">
              <MessageCircle size={17} />
            </span>
            <span className="text-[14px] font-bold text-[#0b2218]">
              WhatsApp
            </span>
          </a>

          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ animationDelay: '150ms' }}
            className="animate-tile-in group flex items-center gap-3 rounded-2xl border border-[#dce8e1] bg-[#f8fbf9] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a683b] active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0b2218] text-white transition-transform duration-200 group-hover:scale-105">
              <Send size={17} />
            </span>
            <span className="text-[14px] font-bold text-[#0b2218]">
              Telegram
            </span>
          </a>

          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ animationDelay: '200ms' }}
            className="animate-tile-in group flex items-center gap-3 rounded-2xl border border-[#ead8dd] bg-[#fdf9fa] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#881337] active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6b2137] text-white transition-transform duration-200 group-hover:scale-105">
              <Share2 size={17} />
            </span>
            <span className="text-[14px] font-bold text-[#0b2218]">
              Facebook
            </span>
          </a>
        </div>

        {igCopied && (
          <p
            role="status"
            className="animate-pop-in mt-3.5 flex items-center justify-center gap-2 rounded-xl bg-[#fbf0f2] px-3.5 py-2.5 text-[13px] font-semibold text-[#881337]"
          >
            <Check size={15} className="shrink-0" />
            <span>Copied for Instagram</span>
          </p>
        )}

        <button
          type="button"
          onClick={() => copyText(inviteUrl || fullInviteText, 'link')}
          className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0a683b] px-5 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(10,104,59,0.2)] transition-all hover:bg-[#07552f] active:scale-[0.98]"
        >
          {copiedLink ? <Check size={16} /> : <Copy size={16} />}
          <span>{copiedLink ? 'Invite link copied' : 'Copy invite link'}</span>
        </button>
      </div>
    </div>
  )
}

function SuccessCard({
  duplicate,
  onReset,
  onOpenShare,
  shareModalOpen,
}: {
  duplicate: boolean
  onReset: () => void
  onOpenShare: () => void
  shareModalOpen: boolean
}) {
  const [copiedLink, setCopiedLink] = useState(false)

  const inviteUrl = getCleanInviteUrl()
  const shareMessage = 'Join me on Swaroop'
  const fullInviteText = inviteUrl
    ? `${shareMessage} ${inviteUrl}`
    : shareMessage

  async function copyInvite() {
    let success = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(inviteUrl || fullInviteText)
        success = true
      }
    } catch {
      success = false
    }
    if (!success) {
      success = copyTextFallback(inviteUrl || fullInviteText)
    }
    if (success) {
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2200)
    }
  }

  return (
    <div className="animate-pop-in text-center py-2" aria-live="polite">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#f2d2db] bg-[#fbf0f2] text-[#881337]">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a683b] text-white">
          <Check size={22} />
        </span>
      </div>
      <p className="text-[13px] font-bold tracking-[0.04em] text-[#881337]">
        {duplicate ? 'Already on the list' : 'You are on the list'}
      </p>
      <h3 className="mt-2 text-[28px] font-black tracking-[-0.025em] text-[#0b2218]">
        {duplicate ? 'Spot already saved' : 'Early access confirmed'}
      </h3>
      <p className="mx-auto mt-2.5 max-w-[320px] text-[15px] leading-[1.6] text-[#52685c]">
        Invite a friend while you wait
      </p>

      {/* Primary Share Actions */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={copyInvite}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0a683b] px-5 text-[14px] font-bold text-white transition-all hover:bg-[#07552f] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
        >
          {copiedLink ? <Check size={16} /> : <Copy size={16} />}
          {copiedLink ? 'Invite copied' : 'Copy invite link'}
        </button>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={shareModalOpen}
          onClick={onOpenShare}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#e7cbd3] bg-[#fbf0f2] px-5 text-[14px] font-bold text-[#881337] transition-all hover:-translate-y-0.5 hover:bg-[#f6e1e7] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#881337]"
        >
          <Share2 size={16} />
          <span>Share with friends</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex min-h-[40px] items-center justify-center px-4 text-[13px] font-medium text-[#587064] transition-colors hover:text-[#0a683b]"
      >
        Back to form
      </button>
    </div>
  )
}

export function WaitlistLanding() {
  const [skin, setSkin] = useState<SkinType>('Combination')
  const [email, setEmail] = useState('')
  const [instagram, setInstagram] = useState('')
  const [websiteTrap, setWebsiteTrap] = useState('')
  const [result, setResult] = useState<{ duplicate: boolean } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const submittingRef = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('.scroll-reveal')
    )
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'))
      return () => window.removeEventListener('scroll', onScroll)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    )

    targets.forEach((el) => observer.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current) return
    setError('')

    const cleanEmail = email.trim().toLowerCase()
    const rawInstagram = instagram.trim().replace(/^@+/, '')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address')
      return
    }
    if (rawInstagram && !/^[a-zA-Z0-9._]{1,30}$/.test(rawInstagram)) {
      setError(
        'Instagram handles can only use letters, numbers, and underscores'
      )
      return
    }

    submittingRef.current = true
    setLoading(true)
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          instagram: rawInstagram || null,
          skinType: skin,
          website: websiteTrap.trim(),
        }),
      })

      const payload = (await response.json()) as {
        ok?: boolean
        alreadyJoined?: boolean
        error?: string
      }

      if (!response.ok || !payload.ok) {
        setError(
          payload.error ||
            'We could not save your spot right now Please try again'
        )
        return
      }

      setResult({ duplicate: Boolean(payload.alreadyJoined) })
    } catch {
      setError('We could not save your spot right now Please try again')
    } finally {
      submittingRef.current = false
      setLoading(false)
    }
  }

  return (
    <div id="top" className="min-h-screen bg-white text-[#0b2218]">
      {/* Sticky Glassmorphism Top Bar */}
      <div className="sticky top-3 z-40 mx-auto max-w-[1160px] px-4 md:px-8 pt-3">
        <header
          className={`flex h-16 md:h-[72px] items-center justify-between gap-6 rounded-2xl border px-4 sm:px-6 transition-all duration-300 backdrop-blur-xl ${
            scrolled
              ? 'border-white/70 bg-white/75 shadow-[0_12px_36px_rgba(11,34,24,0.08)] ring-1 ring-[#dcebe2]/80'
              : 'border-[#e6f0ea]/90 bg-white/65 shadow-[0_6px_24px_rgba(11,34,24,0.04)]'
          }`}
        >
          <SwaroopLogo />
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#4a6154]"
          >
            <a
              href="#features"
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0a683b] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#0a683b] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              Features
            </a>
            <a
              href="#faq"
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#881337] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#881337] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              FAQ
            </a>
            <a
              href="#signup"
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0a683b] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#0a683b] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              Early access
            </a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={shareModalOpen}
              onClick={() => setShareModalOpen(true)}
              className="group inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#ead4da] bg-[#fbf0f2]/85 px-3.5 sm:px-4 text-[13px] sm:text-[14px] font-bold text-[#881337] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#881337]/45 hover:bg-[#fbf0f2] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#881337]"
            >
              <Share2 size={15} />
              <span className="hidden sm:inline">Share with friends</span>
              <span className="sm:hidden">Share</span>
            </button>
            <a
              href="#signup"
              className="group inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[#0a683b] px-4 sm:px-5 text-[13px] sm:text-[14px] font-bold text-white whitespace-nowrap shrink-0 shadow-[0_6px_16px_rgba(10,104,59,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#07552f] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
            >
              <span>Join waitlist</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </header>
      </div>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1160px] px-6 md:px-10 pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p
                style={{ animationDelay: '0ms' }}
                className="animate-hero-in flex items-center gap-2.5 text-[13px] font-bold tracking-[0.06em] text-[#881337] mb-5"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-5 bg-[#881337]"
                />
                Made for Nepal
              </p>
              <h1
                style={{ animationDelay: '70ms' }}
                className="animate-hero-in text-[clamp(2.9rem,5.8vw,4.6rem)] font-black leading-[1.03] tracking-[-0.035em] text-[#0b2218] text-balance mb-5"
              >
                Skincare that{' '}
                <span className="text-[#0a683b]">gets your</span>{' '}
                <span className="text-[#881337]">world</span>
              </h1>
              <p
                style={{ animationDelay: '140ms' }}
                className="animate-hero-in max-w-[460px] text-[17px] leading-[1.65] text-[#52665a] mb-8"
              >
                Thoughtful daily routines shaped around local weather, your
                skin type, and your NPR budget
              </p>
              <div
                style={{ animationDelay: '210ms' }}
                className="animate-hero-in flex flex-wrap items-center gap-4"
              >
                <a
                  href="#signup"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#0a683b] px-7 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(10,104,59,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#07552f] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
                >
                  <span>Join early access</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href="#faq"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#ead4da] bg-[#fdf7f8] px-6 text-[14px] font-bold text-[#881337] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fbf0f2] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  Read FAQ
                </a>
              </div>
            </div>

            {/* Compact Kathmandu Daily Check Card with Gentle Float */}
            <div
              style={{ animationDelay: '180ms' }}
              className="animate-hero-in lg:col-span-6"
            >
              <div className="animate-card-float rounded-3xl border border-[#e6e9de] bg-gradient-to-br from-[#eef6ee] via-[#f7f4ee] to-[#fbf0f2] p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(37,67,42,0.14)]">
                <div className="rounded-2xl border border-[#e6ece4] bg-white p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#edf3ef]">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fbf0f2] text-[#881337]">
                        <Sun size={20} />
                      </span>
                      <div>
                        <p className="text-[16px] font-bold text-[#0b2218]">
                          Kathmandu Valley
                        </p>
                        <p className="text-[13px] text-[#6d7f74]">
                          Weather aware check
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="min-w-0 rounded-xl border border-[#f2dde3] bg-[#fdf8f9] p-3.5 transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[12px] font-medium text-[#6d7f74]">
                        UV Index
                      </p>
                      <p className="mt-1 text-[15px] font-bold tabular-nums text-[#881337] leading-snug">
                        7 High
                      </p>
                    </div>
                    <div className="min-w-0 rounded-xl border border-[#edf1eb] bg-[#fafbf8] p-3.5 transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[12px] font-medium text-[#6d7f74]">
                        Dust
                      </p>
                      <p className="mt-1 text-[15px] font-bold text-[#0b2218] leading-snug">
                        Moderate
                      </p>
                    </div>
                    <div className="min-w-0 rounded-xl border border-[#edf1eb] bg-[#fafbf8] p-3.5 transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[12px] font-medium text-[#6d7f74]">
                        Humidity
                      </p>
                      <p className="mt-1 text-[15px] font-bold tabular-nums text-[#0a683b] leading-snug">
                        62%
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3.5 rounded-xl bg-[#f4faf6] px-4 py-3.5 text-[#0a683b]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e6f2e9]">
                      <Check size={16} />
                    </span>
                    <p className="text-[14px] font-semibold text-[#173525]">
                      Finish your morning routine with SPF 50
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compact, Clean 3-Item Feature Row */}
        <section
          id="features"
          aria-labelledby="features-title"
          className="scroll-mt-24 border-y border-[#edf3ef] bg-[#fafcfb] px-6 md:px-10 py-12 md:py-14"
        >
          <div className="mx-auto max-w-[1160px]">
            <h2 id="features-title" className="sr-only">
              Built for everyday care
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    style={{ transitionDelay: `${idx * 70}ms` }}
                    className="scroll-reveal flex items-start gap-4 rounded-2xl border border-[#e3eee8] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#881337]/30 hover:shadow-[0_12px_28px_-16px_rgba(11,34,24,0.12)]"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconTone}`}
                    >
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#0b2218]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.55] text-[#587064]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Smooth FAQ */}
        <FaqSection />

        {/* FINAL SECTION ON WEBSITE: Centered Waitlist Form */}
        <section
          id="signup"
          aria-labelledby="signup-title"
          className="scroll-mt-24 border-t border-[#e8dfe2] bg-gradient-to-b from-[#f4faf7] via-[#f8f5f6] to-[#fbf0f2] px-6 py-18 md:py-24"
        >
          <div className="scroll-reveal mx-auto max-w-[540px] text-center mb-10">
            <p className="text-[13px] font-bold tracking-[0.06em] text-[#881337] mb-2.5">
              Early access
            </p>
            <h2
              id="signup-title"
              className="text-[clamp(2.1rem,4vw,3rem)] font-black tracking-[-0.03em] leading-[1.1] text-[#0b2218] text-balance"
            >
              Find your <span className="text-[#881337]">Swaroop</span>
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#52685c]">
              Join the waitlist for thoughtful care built around Nepal
            </p>
          </div>

          <div className="scroll-reveal mx-auto max-w-[540px] rounded-3xl border border-[#e7d8dd] bg-white p-7 sm:p-10 md:p-12 shadow-[0_24px_64px_-16px_rgba(136,19,55,0.12)]">
            {result ? (
              <SuccessCard
                duplicate={result.duplicate}
                onOpenShare={() => setShareModalOpen(true)}
                shareModalOpen={shareModalOpen}
                onReset={() => {
                  setResult(null)
                  setError('')
                  setEmail('')
                  setInstagram('')
                }}
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot field hidden from human users */}
                <input
                  type="text"
                  name="website"
                  value={websiteTrap}
                  onChange={(e) => setWebsiteTrap(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="flex items-center gap-3.5 pb-6 border-b border-[#f0eaec]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fbf0f2] text-[#881337]">
                    <UserRound size={19} />
                  </span>
                  <div>
                    <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#0b2218]">
                      Save your spot
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[#5c7266]">
                      Choose your skin type and share your email
                    </p>
                  </div>
                </div>

                <fieldset className="mt-7 border-0 p-0">
                  <legend className="mb-3 block text-[14px] font-bold text-[#1d3527]">
                    What is your skin type
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {skinTypes.map((type) => {
                      const isSelected = skin === type
                      return (
                        <button
                          type="button"
                          key={type}
                          aria-pressed={isSelected}
                          onClick={() => setSkin(type)}
                          className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 text-[14px] font-semibold transition-all duration-150 active:scale-[0.97] whitespace-nowrap select-none ${
                            isSelected
                              ? 'border-[#881337] bg-[#fbf0f2] text-[#881337] ring-1 ring-[#881337] shadow-xs'
                              : 'border-[#dceae2] bg-white text-[#4f6559] hover:-translate-y-0.5 hover:border-[#881337]/40 hover:text-[#0b2218]'
                          }`}
                        >
                          {isSelected ? (
                            <Check size={15} />
                          ) : type === 'Sensitive' ? (
                            <ShieldCheck size={15} />
                          ) : (
                            <Droplets size={15} />
                          )}
                          {type}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <div className="mt-6">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[14px] font-bold text-[#1d3527]"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="Enter your email address"
                    required
                    maxLength={254}
                    className="h-12 w-full rounded-xl border border-[#dceae2] bg-white px-4 text-[16px] text-[#0b2218] placeholder:text-[#98aba0] outline-none transition-all focus:border-[#0a683b] focus:ring-3 focus:ring-[#0a683b]/15"
                  />
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="instagram"
                      className="text-[14px] font-bold text-[#1d3527]"
                    >
                      Instagram
                    </label>
                    <span className="text-[12px] font-semibold text-[#881337]">
                      Optional
                    </span>
                  </div>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#881337]"
                    >
                      <AtSign size={16} />
                    </span>
                    <input
                      id="instagram"
                      name="instagram"
                      type="text"
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      autoComplete="off"
                      placeholder="Your handle"
                      maxLength={32}
                      className="h-12 w-full rounded-xl border border-[#dceae2] bg-white pl-10 pr-4 text-[16px] text-[#0b2218] placeholder:text-[#98aba0] outline-none transition-all focus:border-[#0a683b] focus:ring-3 focus:ring-[#0a683b]/15"
                    />
                  </div>
                </div>

                {error && (
                  <p
                    className="animate-pop-in mt-4 rounded-xl bg-[#fbf0f2] px-4 py-3 text-[14px] font-semibold text-[#881337]"
                    role="alert"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0a683b] px-6 text-[15px] font-bold text-white shadow-[0_8px_22px_rgba(10,104,59,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#07552f] active:scale-[0.98] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Saving your spot
                    </>
                  ) : (
                    <>
                      <span>Save my spot</span>
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] text-[#667d70]">
                  <LockKeyhole size={14} className="text-[#881337]" />
                  Your details stay yours with zero spam
                </p>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mx-auto flex max-w-[1160px] flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#edf3ef] px-6 md:px-10 pt-10 pb-24 sm:pb-12 text-[13px] text-[#587064]">
        <div className="flex items-center gap-4">
          <SwaroopLogo compact />
          <span className="font-semibold text-[#881337]">
            Find your Swarupa
          </span>
        </div>
        <p className="m-0">© 2026 Swaroop Made with care in Nepal</p>
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-bold text-[#0a683b] hover:text-[#881337] transition-colors whitespace-nowrap"
        >
          <span>Back to top</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
      </footer>

      {/* Sleek Always-Visible Floating Waitlist Button (Bottom Left) */}
      <a
        href="#signup"
        className="group fixed bottom-5 left-5 z-50 inline-flex min-h-[46px] items-center gap-3 rounded-full border border-white/25 bg-[#0b2218]/90 pl-5 pr-2.5 py-2 text-[14px] font-bold text-white shadow-[0_14px_34px_rgba(11,34,24,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a683b] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#881337] whitespace-nowrap"
      >
        <span>Join the waitlist</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#881337] text-white transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight size={14} />
        </span>
      </a>

      <ShareInviteModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </div>
  )
}
