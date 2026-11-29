'use client'

import { useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, Droplets, Camera, Leaf, LockKeyhole, ScanFace, Share2, ShieldCheck, Sparkles, Sun, Wind } from 'lucide-react'
import { SwaroopLogo } from '@/components/swaroop-logo'
import { getSupabase } from '@/lib/supabase'

type SkinType = 'Oily' | 'Dry' | 'Combination' | 'Sensitive'
type Slide = { eyebrow: string; title: string; body: string; icon: typeof Sun; detail: string; accent: string }

const skinTypes: SkinType[] = ['Oily', 'Dry', 'Combination', 'Sensitive']
const slides: Slide[] = [
  { eyebrow: 'Made for your forecast', title: 'Your routine, in sync with the sky.', body: 'UV index, Kathmandu dust and the day’s weather shape a routine that makes sense for right now.', icon: Sun, detail: 'UV 7 · Dusty afternoon', accent: 'sunny' },
  { eyebrow: 'Skincare, without guesswork', title: 'A smarter routine for your budget.', body: 'Build a wardrobe with local and regional finds, track what you own and keep every step within your NPR budget.', icon: Droplets, detail: 'Your skin. Your spend.', accent: 'budget' },
  { eyebrow: 'A closer look, thoughtfully', title: 'Four angles. A little more insight.', body: 'A guided four-angle skin check helps you notice changes over time, with your privacy always in mind.', icon: ScanFace, detail: 'Front · Left · Right · Close-up', accent: 'scan' },
]

function FeaturePreview({ index, setIndex }: { index: number; setIndex: (value: number) => void }) {
  const slide = slides[index]
  const Icon = slide.icon
  return (
    <section className="preview-card" aria-label="Swaroop feature preview">
      <div className={`preview-art preview-art-${slide.accent}`} aria-hidden="true">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="weather-tile"><Icon size={20} /><span>{slide.detail}</span></div>
        <div className="art-leaf"><Leaf size={82} strokeWidth={1.1} /></div>
        <div className="art-caption">SWAROOP / 01</div>
      </div>
      <div className="preview-copy">
        <div className="preview-topline"><span>{slide.eyebrow}</span><div className="slide-controls"><button aria-label="Previous feature" onClick={() => setIndex((index + slides.length - 1) % slides.length)}><ChevronLeft size={17} /></button><span>0{index + 1}<i> / 03</i></span><button aria-label="Next feature" onClick={() => setIndex((index + 1) % slides.length)}><ChevronRight size={17} /></button></div></div>
        <h2>{slide.title}</h2><p>{slide.body}</p>
        <div className="slide-progress" aria-hidden="true"><span style={{ transform: `translateX(${index * 100}%)` }} /></div>
      </div>
    </section>
  )
}

function SuccessCard({ spot, duplicate, onReset }: { spot: number; duplicate: boolean; onReset: () => void }) {
  const [copied, setCopied] = useState(false)
  const inviteUrl = typeof window !== 'undefined' ? `${window.location.origin}/?invite=${spot}` : ''
  async function copyInvite() {
    try { await navigator.clipboard.writeText(inviteUrl); setCopied(true); window.setTimeout(() => setCopied(false), 2200) } catch { setCopied(false) }
  }
  async function shareInvite() {
    const shareData = { title: 'Join me on Swaroop', text: 'A skincare companion made for Nepal is coming. Get on the early access list with me.', url: inviteUrl }
    if (navigator.share) { try { await navigator.share(shareData) } catch { /* Share sheet dismissed. */ } }
    else await copyInvite()
  }
  return <div className="success-card" aria-live="polite">
    <div className="success-bloom"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 83C33 72 18 64 18 48c0-11 9-17 18-10 4-14 10-25 14-31 4 6 10 17 14 31 9-7 18-1 18 10 0 16-15 24-32 35Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M50 89V49M50 72 33 56m17 24 18-19M34 86l-8 8m25-5v8m23-11 7 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg><span><Check size={22} /></span></div>
    <p className="success-kicker">{duplicate ? 'You’re already on the list' : 'You’re on the list'}</p><h2>{duplicate ? 'Your spot is saved.' : 'Your early access starts here.'}</h2><p className="success-message">{duplicate ? 'We found your email on the early access list. Share Swaroop with a friend while you wait.' : 'We’ll be in touch when your place is ready. Until then, bring a friend along.'}</p>
    <div className="spot-number"><span>YOUR WAITLIST SPOT</span><strong>#{spot.toLocaleString()}</strong></div>
    <div className="success-actions"><button className="button-primary" onClick={copyInvite}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? 'Link copied' : 'Copy invite link'}</button><button className="button-secondary" onClick={shareInvite}><Share2 size={17} />Share</button></div>
    <button className="join-another" onClick={onReset}>Back to Swaroop</button>
  </div>
}

export function WaitlistLanding({ initialCount }: { initialCount: number | null }) {
  const [skin, setSkin] = useState<SkinType>('Combination')
  const [slide, setSlide] = useState(0)
  const [result, setResult] = useState<{ spot: number; duplicate: boolean } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [count, setCount] = useState(initialCount)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim().toLowerCase()
    const rawInstagram = String(form.get('instagram') ?? '').trim().replace(/^@+/, '')
    const instagram = rawInstagram ? `@${rawInstagram}` : null
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Add a valid email address so we can save your spot.'); return }
    if (rawInstagram && !/^[a-zA-Z0-9._]{1,30}$/.test(rawInstagram)) { setError('Instagram handles can use letters, numbers, dots and underscores.'); return }
    const supabase = getSupabase()
    if (!supabase) { setError('The signup service is not configured yet. Please try again soon.'); return }
    setLoading(true)
    try {
      const { data, error: submitError } = await supabase.rpc('join_waitlist', { p_email: email, p_instagram: instagram, p_skin_type: skin })
      if (submitError) throw submitError
      const row = Array.isArray(data) ? data[0] : null
      if (!row) throw new Error('No signup result')
      setResult({ spot: Number(row.spot_number), duplicate: Boolean(row.already_joined) })
      if (!row.already_joined) setCount((current) => (current ?? 0) + 1)
    } catch {
      setError('We couldn’t save your spot just now. Please check your connection and try again.')
    } finally { setLoading(false) }
  }

  return <main id="top" className="site-shell">
    <header className="topbar"><SwaroopLogo /><div className="topbar-actions"><a href="#signup" className="count-pill"><span className="live-dot" />{count === null ? 'Early access is open' : <><strong>{count.toLocaleString()}</strong> on the list</>}</a><a href="#signup" className="topbar-cta">Join the waitlist <ArrowRight size={15} /></a></div></header>
    <section className="hero-wrap">
      <div className="hero-copy">
        <div className="hero-mark-wrap"><SwaroopLogo compact /><span className="mark-spark"><Sparkles size={14} /></span></div>
        <p className="hero-kicker"><span /> YOUR SKIN, IN ITS ELEMENT</p>
        <h1>Skincare that<br /><span>gets your</span> <em>world.</em></h1>
        <p className="hero-description">Nepal’s weather changes. Your skin does too. Meet your thoughtful, everyday guide to feeling good in your skin.</p>
        <a className="hero-cta" href="#signup">Join the early access list <ArrowRight size={17} /></a>
        <div className="hero-note"><span className="note-icon"><ShieldCheck size={16} /></span><span>Made for Nepal.<br /><strong>Made to feel like you.</strong></span></div>
      </div>
      <div className="hero-visual" aria-label="A sample Swaroop weather-aware routine preview">
        <div className="hero-stamp">SKINCARE, GROUNDED IN YOUR DAY <span>A SAMPLE DAILY CHECK</span></div>
        <div className="hero-preview-panel">
          <div className="daily-check-heading"><span className="daily-check-icon"><Sun size={18} /></span><span><small>YOUR DAY, THOUGHTFULLY</small><strong>Weather-aware care</strong></span><span className="sample-badge">SAMPLE</span></div>
          <p className="daily-check-location">KATHMANDU VALLEY <span>LOCAL CONDITIONS</span></p>
          <div className="weather-metrics"><div><Sun size={16} /><span><small>UV INDEX</small><strong>7 <i>High</i></strong></span></div><div><Wind size={16} /><span><small>DUST</small><strong>Moderate</strong></span></div><div><Droplets size={16} /><span><small>HUMIDITY</small><strong>62%</strong></span></div></div>
          <div className="routine-note"><span className="routine-leaf"><Leaf size={17} /></span><span><small>A GENTLE REMINDER</small><strong>Finish your morning routine with SPF 50.</strong></span><ArrowRight size={16} /></div>
          <p className="sample-disclaimer">An example of how Swaroop adapts to local conditions.</p>
        </div>
        <div className="hero-side-label">CARE THAT FITS YOUR WORLD</div>
      </div>
    </section>

    <section className="signup-section" id="signup">
      <div className="section-intro"><p className="section-kicker">A LITTLE MORE YOU</p><h2>Find your <span>Swaroop.</span></h2><p>Join the early list for skin-first routines made for real life in Nepal.</p></div>
      <div className="signup-panel">
        {result ? <SuccessCard spot={result.spot} duplicate={result.duplicate} onReset={() => { setResult(null); setError('') }} /> : <form onSubmit={handleSubmit} noValidate>
          <div className="form-heading"><span className="form-icon"><Leaf size={18} /></span><div><h3>Your first step, right here.</h3><p>Tell us a little about your skin.</p></div><span className="form-count">01 <i>/ 02</i></span></div>
          <fieldset className="skin-field"><legend>What’s your skin type?</legend><div className="skin-options">{skinTypes.map((type) => <button type="button" key={type} aria-pressed={skin === type} className={`skin-pill ${skin === type ? 'selected' : ''}`} onClick={() => setSkin(type)}>{type === 'Sensitive' ? <ShieldCheck size={15} /> : <Droplets size={15} />}{type}</button>)}</div></fieldset>
          <label className="input-label" htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
          <label className="input-label instagram-label" htmlFor="instagram">Instagram <span>OPTIONAL</span></label><div className="instagram-input"><span><Camera size={17} /></span><input id="instagram" name="instagram" type="text" autoComplete="off" placeholder="yourhandle" maxLength={32} /></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="submit-button" type="submit" disabled={loading}>{loading ? <><span className="spinner" />Saving your spot…</> : <>Save my spot <ArrowRight size={18} /></>}</button>
          <p className="privacy-note"><LockKeyhole size={13} /> Your details stay yours. No spam, ever.</p>
        </form>}
      </div>
    </section>

    <section className="features-section" aria-label="What Swaroop helps with"><div className="features-header"><p className="section-kicker">THOUGHTFUL BY NATURE</p><h2>More than a skincare routine.</h2></div><div className="feature-grid">
      <article className="feature-card"><span className="feature-icon green"><Sun size={20} /></span><h3>Weather-aware care</h3><p>UV, dust and daily weather become part of your routine, not an afterthought.</p><div className="feature-meta"><Wind size={14} /> MADE FOR NEPAL’S ELEMENTS</div></article>
      <article className="feature-card"><span className="feature-icon rose"><Droplets size={20} /></span><h3>Your skincare wardrobe</h3><p>Keep track of your products, explore local favourites and stay on budget in NPR.</p><div className="feature-meta"><span className="npr-symbol">Rs</span> YOUR ROUTINE, YOUR BUDGET</div></article>
      <article className="feature-card"><span className="feature-icon sand"><ScanFace size={20} /></span><h3>A closer look at you</h3><p>A gentle four-angle skin check makes it easier to notice what’s changing.</p><div className="feature-meta"><ShieldCheck size={14} /> PRIVATE BY DESIGN</div></article>
    </div></section>

    <section className="preview-section"><div className="preview-heading"><div><p className="section-kicker">A SNEAK PEEK</p><h2>A daily ritual, <span>reimagined.</span></h2></div><p>Little ways Swaroop meets you where you are.</p></div><FeaturePreview index={slide} setIndex={setSlide} /></section>
    <footer className="footer"><div className="footer-brand"><SwaroopLogo compact /><span>Thoughtfully, for your skin.</span></div><p>© 2026 Swaroop. Made with care in Nepal.</p><a href="#signup">Your skin, your story <ArrowRight size={14} /></a></footer>
  </main>
}
