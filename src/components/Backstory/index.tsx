import { useEffect, useRef, useState } from 'react'
import FieldSelect from '../FieldSelect'
import SectionArrow from '../SectionArrow'
import { AI_API_URL } from '../../ai'
import { isPlaceKind, type EntryKind } from '../../entryKinds'
import './Backstory.less'

export type BackstoryTone =
  | 'neutral'
  | 'heroic'
  | 'grim'
  | 'whimsical'
  | 'mysterious'
  | 'melancholic'

export const BACKSTORY_TONES: { value: BackstoryTone; label: string }[] = [
  { value: 'neutral', label: 'Neutral' },
  { value: 'heroic', label: 'Heroic' },
  { value: 'grim', label: 'Grim' },
  { value: 'whimsical', label: 'Whimsical' },
  { value: 'mysterious', label: 'Mysterious' },
  { value: 'melancholic', label: 'Melancholic' },
]

type BackstoryProps = {
  name: string
  // Places get a description of the place in the same panel
  kind?: EntryKind
  lineageLabel: string
  callingLabel: string | null
  themeLabel: string
  sourceId: string
  tone: BackstoryTone
  initialText?: string
  onToneChange: (tone: BackstoryTone) => void
  onTextChange: (sourceId: string, text: string | null) => void
}

type Status = 'idle' | 'loading' | 'done' | 'error'

const BACKSTORY_LIMIT_STORAGE_KEY = 'heronym:backstory-requests:v1'
const BACKSTORY_REQUEST_LIMIT = 5
const BACKSTORY_REQUEST_WINDOW_MS = 60_000

let inMemoryRequestTimes: number[] = []
let hasWarnedStorageUnavailable = false

function reserveBackstoryRequest(): number | null {
  const now = Date.now()
  let requestTimes = inMemoryRequestTimes

  try {
    const stored = window.localStorage.getItem(BACKSTORY_LIMIT_STORAGE_KEY)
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
    if (!hasWarnedStorageUnavailable) {
      console.warn(
        'Backstory rate limit could not access local storage; using in-memory tracking.',
        err,
      )
      hasWarnedStorageUnavailable = true
    }
  }

  requestTimes = requestTimes.filter((time) => time > now - BACKSTORY_REQUEST_WINDOW_MS)
  requestTimes.sort((a, b) => a - b)
  if (requestTimes.length >= BACKSTORY_REQUEST_LIMIT) {
    inMemoryRequestTimes = requestTimes
    return requestTimes[0] + BACKSTORY_REQUEST_WINDOW_MS
  }

  requestTimes.push(now)
  inMemoryRequestTimes = requestTimes
  try {
    window.localStorage.setItem(BACKSTORY_LIMIT_STORAGE_KEY, JSON.stringify(requestTimes))
  } catch (err) {
    if (!hasWarnedStorageUnavailable) {
      console.warn(
        'Backstory rate limit could not persist to local storage; using in-memory tracking.',
        err,
      )
      hasWarnedStorageUnavailable = true
    }
  }
  return null
}

export default function Backstory({
  name,
  kind = 'character',
  lineageLabel,
  callingLabel,
  themeLabel,
  sourceId,
  tone,
  initialText,
  onToneChange,
  onTextChange,
}: BackstoryProps) {
  const isPlace = isPlaceKind(kind)
  const noun = isPlace ? 'description' : 'backstory'
  const title = isPlace ? 'Description' : 'Backstory'
  const [panelOpen, setPanelOpen] = useState(true)
  const [status, setStatus] = useState<Status>(initialText ? 'done' : 'idle')
  const [text, setText] = useState(initialText ?? '')
  const [error, setError] = useState('')
  const [retryAt, setRetryAt] = useState<number | null>(null)
  const [retrySeconds, setRetrySeconds] = useState(0)

  const mountedRef = useRef(true)
  const requestId = useRef(0)

  useEffect(() => {
    onTextChange(sourceId, text || null)
  }, [onTextChange, sourceId, text])

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (retryAt === null) return

    function updateCountdown() {
      const remaining = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000))
      setRetrySeconds(remaining)
      if (remaining === 0) setRetryAt(null)
    }

    updateCountdown()
    const interval = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(interval)
  }, [retryAt])

  async function generate() {
    const retryAfter = reserveBackstoryRequest()
    if (retryAfter !== null) {
      setRetryAt(retryAfter)
      setRetrySeconds(Math.max(0, Math.ceil((retryAfter - Date.now()) / 1000)))
      setStatus('error')
      return
    }

    setRetryAt(null)
    setStatus('loading')
    setText('')
    setError('')

    try {
      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(isPlace ? { type: 'description', kind } : {}),
          name,
          lineageLabel,
          callingLabel,
          themeLabel,
          tone,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data?.error || `${title} request failed (${response.status})`)
      }
      if (typeof data?.text !== 'string' || !data.text.trim()) {
        throw new Error(`${title} API returned an empty response.`)
      }
      setText(data.text.trim())
      setStatus('done')
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : `Error generating ${noun}`)
      setStatus('error')
    }
  }

  return (
    <section className="backstory-panel" aria-labelledby="backstory-title">
      <div className="backstory-panel-heading">
        <h2 id="backstory-title">{title}</h2>
        <button
          type="button"
          className="backstory-toggle"
          aria-label={`${panelOpen ? 'Hide' : 'Show'} ${noun}`}
          aria-expanded={panelOpen}
          aria-controls="backstory-content"
          onClick={() => setPanelOpen((open) => !open)}
        >
          <SectionArrow direction={panelOpen ? 'up' : 'down'} />
        </button>
      </div>

      <div id="backstory-content" className="backstory-content" hidden={!panelOpen}>
        <div className="backstory-tone">
          <FieldSelect
            id="backstory-tone-select"
            label="Tone"
            value={tone}
            options={BACKSTORY_TONES}
            onChange={(value) => onToneChange(value as BackstoryTone)}
          />
        </div>

        {status === 'idle' && (
          <button type="button" className="backstory-btn" onClick={generate}>
            Generate {noun}
          </button>
        )}

        {status === 'loading' && <p className="backstory-hint">Generating {noun}</p>}

        {status === 'done' && <p className="backstory-text">{text}</p>}

        {retryAt !== null && retrySeconds > 0 && (
          <p className="backstory-error">
            You can generate up to {BACKSTORY_REQUEST_LIMIT} {isPlace ? 'descriptions' : 'backstories'}{' '}
            per minute. Try again in{' '}
            {retrySeconds} {retrySeconds === 1 ? 'second' : 'seconds'}.
          </p>
        )}

        {status === 'error' && retryAt === null && error && (
          <p className="backstory-error">{error}</p>
        )}

        {(status === 'done' || status === 'error') && (
          <button type="button" className="backstory-btn backstory-btn-small" onClick={generate}>
            Regenerate {noun}
          </button>
        )}
      </div>
    </section>
  )
}