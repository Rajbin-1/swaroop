'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import {
  ArrowRight,
  AtSign,
  Check,
  ChevronDown,
  Copy,
  Droplets,
  LockKeyhole,
  ScanFace,
  Share2,
  ShieldCheck,
  Sun,
  UserRound,
  Wind,
} from 'lucide-react'
import { SwaroopLogo } from '@/components/swaroop-logo'

type SkinType = 'Oily' | 'Dry' | 'Combination' | 'Sensitive'
const skinTypes: SkinType[] = ['Oily', 'Dry', 'Combination', 'Sensitive']

const featureCards = [
  {
    title: 'Weather aware care',
    description: 'UV, dust, and local humidity shape your daily steps',
    meta: 'Made for Nepal',
    icon: Sun,
    iconTone: 'bg-[#edf7f0] text-[#0a683b]',
    metaTone: 'text-[#0a683b]',
  },
  {
    title: 'Skincare wardrobe',
    description: 'Track what you own and plan comfortably in NPR',
    meta: 'Built around your budget',
    icon: Droplets,
    iconTone: 'bg-[#fbf0f2] text-[#881337]',
    metaTone: 'text-[#881337]',
  },
  {
    title: 'Private skin check',
    description: 'Notice gentle changes over time with full privacy',
    meta: 'Private by design',
    icon: ScanFace,
    iconTone: 'bg-[#f6f3e8] text-[#6d6628]',
    metaTone: 'text-[#587064]',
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
      'Yes Your email, Instagram handle, and skin type stay completely private and are never sold or shared',
  },
  {
    question: 'Does it work for sensitive skin',
    answer:
      'Yes Select your exact skin type in the form below so every routine stays gentle and suitable',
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
      className="mx-auto max-w-[820px] px-6 md:px-10 py-14 md:py-20"
    >
      <div className="text-center mb-10">
        <p className="text-[13px] font-bold tracking-[0.06em] text-[#881337] mb-2.5">
          Common questions
        </p>
        <h2
          id="faq-title"
          className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-black tracking-[-0.03em] leading-[1.1] text-[#0b2218] text-balance"
        >
          Everything you need to know
        </h2>
      </div>

      <div className="space-y-3">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={item.question}
              className={`rounded-2xl border transition-colors duration-200 ${
                isOpen
                  ? 'border-[#881337]/30 bg-[#fdf8f9]'
                  : 'border-[#e3eee8] bg-white hover:border-[#c2dccb]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#881337] rounded-2xl"
              >
                <span className="text-[16px] sm:text-[17px] font-bold tracking-[-0.01em] text-[#0b2218]">
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen
                      ? 'bg-[#fbf0f2] text-[#881337]'
                      : 'bg-[#f4faf7] text-[#0a683b]'
                  }`}
                >
                  <ChevronDown size={17} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 pt-0 text-[15px] leading-[1.65] text-[#52685c]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function SuccessCard({
  duplicate,
  onReset,
}: {
  duplicate: boolean
  onReset: () => void
}) {
  const [copied, setCopied] = useState(false)
  const inviteUrl =
    typeof window !== 'undefined' ? window.location.origin : ''

  async function copyInvite() {
    let success = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(inviteUrl)
        success = true
      }
    } catch {
      success = false
    }
    if (!success) {
      success = copyTextFallback(inviteUrl)
    }
    if (success) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  async function shareInvite() {
    const shareData = {
      title: 'Join me on Swaroop',
      text: 'A skincare companion made for Nepal is coming',
      url: inviteUrl,
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch {
        /* Fallback to clipboard copy if share dismissed or unavailable */
      }
    }
    await copyInvite()
  }

  return (
    <div className="text-center py-3" aria-live="polite">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#f2d2db] bg-[#fbf0f2] text-[#881337]">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a683b] text-white">
          <Check size={22} />
        </span>
      </div>
      <p className="text-[13px] font-bold tracking-[0.04em] text-[#881337]">
        {duplicate ? 'You are already on the list' : 'You are on the list'}
      </p>
      <h3 className="mt-2 text-[28px] font-black tracking-[-0.025em] text-[#0b2218]">
        {duplicate ? 'Your spot is already saved' : 'Early access confirmed'}
      </h3>
      <p className="mx-auto mt-3 max-w-[360px] text-[15px] leading-[1.65] text-[#52685c]">
        {duplicate
          ? 'We found your details on our list Feel free to share Swaroop with a friend'
          : 'We will reach out when your place is ready Share Swaroop with someone close'}
      </p>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={copyInvite}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0a683b] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#07552f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Link copied' : 'Copy invite link'}
        </button>
        <button
          type="button"
          onClick={shareInvite}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#e7cbd3] bg-[#fbf0f2] px-5 text-[14px] font-bold text-[#881337] transition-colors hover:bg-[#f6e1e7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#881337]"
        >
          <Share2 size={16} />
          Share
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
  const [result, setResult] = useState<{ duplicate: boolean } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const submittingRef = useRef(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current) return
    setError('')

    const formData = new FormData(event.currentTarget)
    const honeypot = String(formData.get('website') ?? '').trim()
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
          website: honeypot,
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
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white text-[#0b2218]">
        {/* Top Bar */}
        <header className="mx-auto flex h-24 md:h-28 max-w-[1160px] items-center justify-between gap-8 border-b border-[#edf3ef] px-6 md:px-10">
          <SwaroopLogo />
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#4a6154]"
          >
            <a
              href="#features"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0a683b]"
            >
              Features
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#881337]"
            >
              FAQ
            </a>
            <a
              href="#signup"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0a683b]"
            >
              Early access
            </a>
          </nav>
          <a
            href="#signup"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0a683b] px-5 text-[14px] font-bold text-white whitespace-nowrap shrink-0 shadow-[0_6px_16px_rgba(10,104,59,0.16)] transition-all hover:-translate-y-0.5 hover:bg-[#07552f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
          >
            Join waitlist
            <ArrowRight size={15} />
          </a>
        </header>

        <main>
          {/* Concise Hero */}
          <section className="mx-auto max-w-[1160px] px-6 md:px-10 pt-12 pb-14 md:pt-18 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="flex items-center gap-2.5 text-[13px] font-bold tracking-[0.06em] text-[#881337] mb-5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-5 bg-[#881337]"
                  />
                  Made for Nepal
                </p>
                <h1 className="text-[clamp(2.9rem,5.8vw,4.6rem)] font-black leading-[1.03] tracking-[-0.035em] text-[#0b2218] text-balance mb-5">
                  Skincare that{' '}
                  <span className="text-[#0a683b]">gets your</span>{' '}
                  <span className="text-[#881337]">world</span>
                </h1>
                <p className="max-w-[460px] text-[17px] leading-[1.65] text-[#52665a] mb-8">
                  Thoughtful daily routines shaped around local weather, your
                  skin type, and your NPR budget
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#signup"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#0a683b] px-7 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(10,104,59,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#07552f] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
                  >
                    Join early access
                    <ArrowRight size={17} />
                  </a>
                  <a
                    href="#faq"
                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#ead4da] bg-[#fdf7f8] px-6 text-[14px] font-bold text-[#881337] transition-colors hover:bg-[#fbf0f2] whitespace-nowrap shrink-0"
                  >
                    Read FAQ
                  </a>
                </div>
              </div>

              {/* Compact Kathmandu Daily Check Card */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#e6e9de] bg-gradient-to-br from-[#eef6ee] via-[#f7f4ee] to-[#fbf0f2] p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(37,67,42,0.14)]">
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

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-[#f2dde3] bg-[#fdf8f9] p-3.5">
                        <p className="text-[12px] font-medium text-[#6d7f74]">
                          UV Index
                        </p>
                        <p className="mt-1 text-[16px] font-bold tabular-nums text-[#881337]">
                          7 High
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#edf1eb] bg-[#fafbf8] p-3.5">
                        <p className="text-[12px] font-medium text-[#6d7f74]">
                          Dust
                        </p>
                        <p className="mt-1 text-[16px] font-bold text-[#0b2218]">
                          Moderate
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#edf1eb] bg-[#fafbf8] p-3.5">
                        <p className="text-[12px] font-medium text-[#6d7f74]">
                          Humidity
                        </p>
                        <p className="mt-1 text-[16px] font-bold tabular-nums text-[#0a683b]">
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

          {/* Short 3-Card Feature Strip */}
          <section
            id="features"
            aria-labelledby="features-title"
            className="border-y border-[#edf3ef] bg-[#fafcfb] px-6 md:px-10 py-14 md:py-20"
          >
            <div className="mx-auto max-w-[1160px]">
              <div className="mx-auto max-w-[540px] text-center mb-10">
                <p className="text-[13px] font-bold tracking-[0.06em] text-[#0a683b] mb-2.5">
                  Thoughtful by nature
                </p>
                <h2
                  id="features-title"
                  className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-black tracking-[-0.03em] leading-[1.1] text-[#0b2218] text-balance"
                >
                  Built for everyday care
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {featureCards.map((card) => {
                  const Icon = card.icon
                  return (
                    <article
                      key={card.title}
                      className="rounded-2xl border border-[#e3eee8] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#881337]/30"
                    >
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconTone}`}
                      >
                        <Icon size={20} />
                      </span>
                      <h3 className="mt-5 text-[18px] font-bold tracking-[-0.02em] text-[#0b2218]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#587064]">
                        {card.description}
                      </p>
                      <p
                        className={`mt-5 flex items-center gap-2 text-[13px] font-semibold ${card.metaTone}`}
                      >
                        {card.title === 'Weather aware care' && (
                          <Wind size={15} />
                        )}
                        {card.title === 'Skincare wardrobe' && (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#881337] text-[10px] font-bold text-[#881337]">
                            Rs
                          </span>
                        )}
                        {card.title === 'Private skin check' && (
                          <ShieldCheck size={15} />
                        )}
                        {card.meta}
                      </p>
                    </article>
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
            className="scroll-mt-4 border-t border-[#e8dfe2] bg-gradient-to-b from-[#f4faf7] via-[#f8f5f6] to-[#fbf0f2] px-6 py-18 md:py-24"
          >
            <div className="mx-auto max-w-[540px] text-center mb-10">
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

            <div className="mx-auto max-w-[540px] rounded-3xl border border-[#e7d8dd] bg-white p-7 sm:p-10 md:p-12 shadow-[0_24px_64px_-16px_rgba(136,19,55,0.12)]">
              {result ? (
                <SuccessCard
                  duplicate={result.duplicate}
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
                            className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 text-[14px] font-semibold transition-all duration-150 whitespace-nowrap select-none ${
                              isSelected
                                ? 'border-[#881337] bg-[#fbf0f2] text-[#881337] ring-1 ring-[#881337] shadow-xs'
                                : 'border-[#dceae2] bg-white text-[#4f6559] hover:border-[#881337]/40 hover:text-[#0b2218]'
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
                      className="mt-4 rounded-xl bg-[#fbf0f2] px-4 py-3 text-[14px] font-semibold text-[#881337]"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0a683b] px-6 text-[15px] font-bold text-white shadow-[0_8px_22px_rgba(10,104,59,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#07552f] active:translate-y-0 disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e8a4e]"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Saving your spot
                      </>
                    ) : (
                      <>
                        Save my spot
                        <ArrowRight size={17} />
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
        <footer className="mx-auto flex max-w-[1160px] flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#edf3ef] px-6 md:px-10 py-10 text-[13px] text-[#587064]">
          <div className="flex items-center gap-4">
            <SwaroopLogo compact />
            <span className="font-semibold text-[#881337]">
              Find your Swarupa
            </span>
          </div>
          <p className="m-0">© 2026 Swaroop Made with care in Nepal</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-bold text-[#0a683b] hover:text-[#881337] transition-colors whitespace-nowrap"
          >
            Back to top
            <ArrowRight size={14} />
          </a>
        </footer>
      </div>
    </MotionConfig>
  )
}
