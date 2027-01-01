import { useEffect, useState } from 'react'

export const AI_API_URL = 'https://heronym.hearndaniel.workers.dev/'

export type Tone = 'neutral' | 'heroic' | 'grim' | 'whimsical' | 'mysterious' | 'melancholic'

export const TONES: { value: Tone; label: string }[] = [
  { value: 'neutral', label: 'Neutral' },
  { value: 'heroic', label: 'Heroic' },
  { value: 'grim', label: 'Grim' },
  { value: 'whimsical', label: 'Whimsical' },
  { value: 'mysterious', label: 'Mysterious' },
  { value: 'melancholic', label: 'Melancholic' },
]

// Sends a request to the AI worker. Throws with a message fit to show the user.
export async function requestAi(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const response = await fetch(AI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error || `AI request failed (${response.status})`)
  }
  return data ?? {}
}

// Key name kept from when only backstories were limited, so the limit still
// counts requests made before an update.
const LIMIT_STORAGE_KEY = 'heronym:backstory-requests:v1'
export const REQUEST_LIMIT = 5
const REQUEST_WINDOW_MS = 60_000

let inMemoryRequestTimes: number[] = []
let hasWarnedStorageUnavailable = false

function warnStorageUnavailable(err: unknown) {
  if (hasWarnedStorageUnavailable) return
  console.warn('AI request limit could not use local storage; using in-memory tracking.', err)
  hasWarnedStorageUnavailable = true
}

// Counts a request, or returns the time the next one is allowed.
function reserveRequest(): number | null {
  const now = Date.now()
  let requestTimes = inMemoryRequestTimes

  try {
    const stored = window.localStorage.getItem(LIMIT_STORAGE_KEY)
    if (stored) {
      const parsed: unknown = JSON.parse(stored)
      if (
        Array.isArray(parsed) &&
        parsed.every((time) => typeof time === 'number' && Number.isFinite(time))
      ) {
        requestTimes = parsed
      }
    }
  } catch (err) {
    warnStorageUnavailable(err)
  }

  requestTimes = requestTimes.filter((time) => time > now - REQUEST_WINDOW_MS)
  requestTimes.sort((a, b) => a - b)
  if (requestTimes.length >= REQUEST_LIMIT) {
    inMemoryRequestTimes = requestTimes
    return requestTimes[0] + REQUEST_WINDOW_MS
  }

  requestTimes.push(now)
  inMemoryRequestTimes = requestTimes
  try {
    window.localStorage.setItem(LIMIT_STORAGE_KEY, JSON.stringify(requestTimes))
  } catch (err) {
    warnStorageUnavailable(err)
  }
  return null
}

// The per-minute limit shared by every full generation. `reserve` returns false
// when the limit is reached; `retrySeconds` then counts down to zero.
export function useRequestLimit() {
  const [retryAt, setRetryAt] = useState<number | null>(null)
  const [retrySeconds, setRetrySeconds] = useState(0)

  useEffect(() => {
    if (retryAt === null) return
    const until = retryAt

    function updateCountdown() {
      const remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      setRetrySeconds(remaining)
      if (remaining === 0) setRetryAt(null)
    }

    updateCountdown()
    const interval = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(interval)
  }, [retryAt])

  function reserve(): boolean {
    const next = reserveRequest()
    setRetryAt(next)
    return next === null
  }

  return { reserve, retrySeconds: retryAt === null ? 0 : retrySeconds }
}
