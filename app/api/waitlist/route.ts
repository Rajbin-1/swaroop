import { promises as fs } from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const VALID_SKIN_TYPES = new Set(['Oily', 'Dry', 'Combination', 'Sensitive'])
const STORE_PATH = path.join('/tmp', 'swaroop-waitlist-store.json')
const RATE_LIMIT_PATH = path.join('/tmp', 'swaroop-waitlist-ratelimit.json')

const MAX_PER_IP = 3
const WINDOW_MS = 24 * 60 * 60 * 1000

type WaitlistEntry = {
  email: string
  canonicalEmail: string
  instagram: string | null
  skinType: string
  createdAt: string
}

type PersistedStore = {
  entries: WaitlistEntry[]
}

const memoryEntries: WaitlistEntry[] = []
let loadedStore = false

const rateLimitMap = new Map<string, number[]>()
let loadedRateLimit = false

function canonicalizeEmail(rawEmail: string): string {
  const trimmed = rawEmail.trim().toLowerCase()
  const atIndex = trimmed.lastIndexOf('@')
  if (atIndex <= 0) return trimmed

  let local = trimmed.slice(0, atIndex)
  let domain = trimmed.slice(atIndex + 1)

  if (domain === 'googlemail.com') {
    domain = 'gmail.com'
  }

  if (domain === 'gmail.com') {
    const plusIndex = local.indexOf('+')
    if (plusIndex !== -1) {
      local = local.slice(0, plusIndex)
    }
    local = local.replace(/\./g, '')
  }

  return `${local}@${domain}`
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first && /^[a-fA-F0-9.:]{3,45}$/.test(first)) {
      return first
    }
  }
  const realIp = req.headers.get('x-real-ip')?.trim()
  if (realIp && /^[a-fA-F0-9.:]{3,45}$/.test(realIp)) {
    return realIp
  }
  const cfIp = req.headers.get('cf-connecting-ip')?.trim()
  if (cfIp && /^[a-fA-F0-9.:]{3,45}$/.test(cfIp)) {
    return cfIp
  }
  return 'local-client'
}

function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return true
  const host =
    req.headers.get('x-forwarded-host') || req.headers.get('host') || ''
  if (!host) return true
  try {
    const parsedOrigin = new URL(origin)
    return parsedOrigin.host === host
  } catch {
    return false
  }
}

async function loadStore(): Promise<WaitlistEntry[]> {
  if (loadedStore) return memoryEntries
  loadedStore = true
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8')
    const parsed = JSON.parse(raw) as PersistedStore
    if (Array.isArray(parsed?.entries)) {
      for (const item of parsed.entries) {
        if (item?.canonicalEmail) {
          memoryEntries.push(item)
        }
      }
    }
  } catch {
    // Store file not yet created
  }
  return memoryEntries
}

async function saveStore(entries: WaitlistEntry[]) {
  try {
    await fs.writeFile(
      STORE_PATH,
      JSON.stringify({ entries }, null, 2),
      'utf-8'
    )
  } catch {
    // In-memory store remains active
  }
}

async function loadRateLimits(): Promise<Map<string, number[]>> {
  if (loadedRateLimit) return rateLimitMap
  loadedRateLimit = true
  try {
    const raw = await fs.readFile(RATE_LIMIT_PATH, 'utf-8')
    const parsed = JSON.parse(raw) as Record<string, number[]>
    if (parsed && typeof parsed === 'object') {
      const cutoff = Date.now() - WINDOW_MS
      for (const [ip, timestamps] of Object.entries(parsed)) {
        if (Array.isArray(timestamps)) {
          const valid = timestamps.filter(
            (t) => typeof t === 'number' && t > cutoff
          )
          if (valid.length > 0) rateLimitMap.set(ip, valid)
        }
      }
    }
  } catch {
    // Rate limit file not yet created
  }
  return rateLimitMap
}

async function saveRateLimits(map: Map<string, number[]>) {
  try {
    const obj: Record<string, number[]> = {}
    for (const [k, v] of map.entries()) {
      obj[k] = v
    }
    await fs.writeFile(RATE_LIMIT_PATH, JSON.stringify(obj), 'utf-8')
  } catch {
    // In-memory rate limit remains active
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isSameOrigin(req)) {
      return NextResponse.json(
        { error: 'Request could not be verified' },
        { status: 403 }
      )
    }

    const body = (await req.json()) as Record<string, unknown>
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { error: 'Please check your details and try again' },
        { status: 400 }
      )
    }

    // Honeypot check to block automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: 'Unable to submit right now' },
        { status: 400 }
      )
    }

    if (
      typeof body.email !== 'string' ||
      typeof body.skinType !== 'string' ||
      (body.instagram !== undefined &&
        body.instagram !== null &&
        typeof body.instagram !== 'string')
    ) {
      return NextResponse.json(
        { error: 'Please check your details and try again' },
        { status: 400 }
      )
    }

    const email = body.email.trim().toLowerCase()
    const canonicalEmail = canonicalizeEmail(email)
    const skinType = body.skinType.trim()
    const rawInstagram =
      typeof body.instagram === 'string'
        ? body.instagram.trim().replace(/^@+/, '')
        : ''
    const normalizedInstagram = rawInstagram ? rawInstagram.toLowerCase() : null
    const formattedInstagram = normalizedInstagram
      ? `@${normalizedInstagram}`
      : null

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    if (!VALID_SKIN_TYPES.has(skinType)) {
      return NextResponse.json(
        { error: 'Please select your skin type' },
        { status: 400 }
      )
    }

    if (
      normalizedInstagram &&
      !/^[a-z0-9._]{1,30}$/.test(normalizedInstagram)
    ) {
      return NextResponse.json(
        {
          error:
            'Instagram handles can only use letters, numbers, and underscores',
        },
        { status: 400 }
      )
    }

    // Enforce IP rate limit (max 3 attempts per IP within 24 hours)
    const ip = getClientIp(req)
    const limits = await loadRateLimits()
    const now = Date.now()
    const recentTimestamps = (limits.get(ip) ?? []).filter(
      (ts) => now - ts < WINDOW_MS
    )

    if (recentTimestamps.length >= MAX_PER_IP) {
      return NextResponse.json(
        {
          error:
            'Maximum signups reached from this network Please try again later',
        },
        { status: 429 }
      )
    }

    recentTimestamps.push(now)
    limits.set(ip, recentTimestamps)
    await saveRateLimits(limits)

    // Enforce canonical email & Instagram handle deduplication
    const entries = await loadStore()
    const existingByEmail = entries.find(
      (entry) => entry.canonicalEmail === canonicalEmail
    )
    if (existingByEmail) {
      return NextResponse.json({
        ok: true,
        alreadyJoined: true,
      })
    }

    if (normalizedInstagram) {
      const existingByInstagram = entries.find(
        (entry) =>
          entry.instagram?.replace(/^@+/, '').toLowerCase() ===
          normalizedInstagram
      )
      if (existingByInstagram) {
        return NextResponse.json(
          { error: 'This Instagram handle is already on the waitlist' },
          { status: 409 }
        )
      }
    }

    // Forward to Supabase when configured using canonical email
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    if (url && key && url.startsWith('http')) {
      try {
        const supabase = createClient(url, key)
        const { data, error } = await supabase.rpc('join_waitlist', {
          p_email: canonicalEmail,
          p_instagram: formattedInstagram,
          p_skin_type: skinType,
        })

        const row = Array.isArray(data) ? data[0] : null
        if (!error && row) {
          entries.push({
            email,
            canonicalEmail,
            instagram: formattedInstagram,
            skinType,
            createdAt: new Date().toISOString(),
          })
          await saveStore(entries)

          return NextResponse.json({
            ok: true,
            alreadyJoined: Boolean(row.already_joined),
          })
        }
      } catch {
        // Fall back to local persistent store cleanly
      }
    }

    entries.push({
      email,
      canonicalEmail,
      instagram: formattedInstagram,
      skinType,
      createdAt: new Date().toISOString(),
    })
    await saveStore(entries)

    return NextResponse.json({
      ok: true,
      alreadyJoined: false,
    })
  } catch {
    return NextResponse.json(
      { error: 'We could not save your spot right now Please try again' },
      { status: 400 }
    )
  }
}
