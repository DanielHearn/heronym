import { useEffect, useId, useState } from 'react'
import { AI_API_URL } from '../../ai'
import type { BackstoryTone } from '../Backstory'
import SectionArrow from '../SectionArrow'
import './CharacterHook.less'

export type CharacterHookData = {
  hook: string
  motivation: string
  flaw: string
  secret: string
}

type HookField = keyof CharacterHookData
type Status = 'idle' | 'loading' | 'done' | 'error'

const HOOK_FIELDS: { key: HookField; label: string }[] = [
  { key: 'hook', label: 'Character hook' },
  { key: 'motivation', label: 'Motivation' },
  { key: 'flaw', label: 'Flaw' },
  { key: 'secret', label: 'Secret' },
]

type CharacterHookProps = {
  name: string
  lineageLabel: string
  callingLabel: string | null
  themeLabel: string
  sourceId: string
  tone: BackstoryTone
  initialHook?: CharacterHookData
  onHookChange: (sourceId: string, hook: CharacterHookData | null) => void
}

function isCharacterHook(value: unknown): value is CharacterHookData {
  return (
    typeof value === 'object' &&
    value !== null &&
    HOOK_FIELDS.every(
      ({ key }) => typeof (value as Record<HookField, unknown>)[key] === 'string',
    )
  )
}

export default function CharacterHook({
  name,
  lineageLabel,
  callingLabel,
  themeLabel,
  sourceId,
  tone,
  initialHook,
  onHookChange,
}: CharacterHookProps) {
  const [panelOpen, setPanelOpen] = useState(true)
  const [hook, setHook] = useState<CharacterHookData | null>(initialHook ?? null)
  const [status, setStatus] = useState<Status>('idle')
  const [loadingSection, setLoadingSection] = useState<HookField | null>(null)
  const [error, setError] = useState('')
  const baseId = useId()
  const contentId = `${baseId}-content`

  useEffect(() => {
    onHookChange(sourceId, hook)
  }, [hook, onHookChange, sourceId])

  async function generate(section?: HookField) {
    setLoadingSection(section ?? null)
    setStatus('loading')
    setError('')

    try {
      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'character-hook',
          ...(section ? { section } : {}),
          ...(section && hook ? { context: hook } : {}),
          name,
          lineageLabel,
          callingLabel,
          themeLabel,
          tone,
        }),
      })
      const data: unknown = await response.json()
      if (!response.ok) {
        const message =
          typeof data === 'object' && data !== null && 'error' in data
            ? String(data.error)
            : `Character hook request failed (${response.status})`
        throw new Error(message)
      }

      if (section) {
        const text =
          typeof data === 'object' && data !== null && 'text' in data ? data.text : null
        if (typeof text !== 'string' || !text.trim()) {
          throw new Error('Character hook API returned an empty response.')
        }
        setHook((current) => (current ? { ...current, [section]: text.trim() } : current))
      } else {
        const generated =
          typeof data === 'object' && data !== null && 'hook' in data ? data.hook : null
        if (!isCharacterHook(generated)) {
          throw new Error('Character hook API returned an invalid response.')
        }
        setHook(generated)
      }
      setStatus('done')
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Error generating character hook')
      setStatus('error')
    }
  }

  function updateField(key: HookField, value: string) {
    setHook((current) => (current ? { ...current, [key]: value } : current))
  }

  return (
    <section className="character-hook-panel" aria-labelledby="character-hook-title">
      <div className="character-hook-heading">
        <h2 id="character-hook-title">Character Hook</h2>
        <div className="character-hook-heading-actions">
          {hook && (
            <button
              type="button"
              className="character-hook-button"
              onClick={() => void generate()}
              disabled={status === 'loading'}
            >
              Regenerate all
            </button>
          )}
          <button
            type="button"
            className="character-hook-toggle"
            aria-label={panelOpen ? 'Hide character hook' : 'Show character hook'}
            aria-expanded={panelOpen}
            aria-controls={contentId}
            onClick={() => setPanelOpen((open) => !open)}
          >
            <SectionArrow direction={panelOpen ? 'up' : 'down'} />
          </button>
        </div>
      </div>

      <div id={contentId} className="character-hook-content" hidden={!panelOpen}>
        {!hook && status !== 'loading' && (
          <button type="button" className="character-hook-button" onClick={() => void generate()}>
            {status === 'error' ? 'Try again' : 'Generate character hook'}
          </button>
        )}

        {status === 'loading' && (
          <p className="character-hook-hint">
            Generating{' '}
            {loadingSection
              ? HOOK_FIELDS.find(({ key }) => key === loadingSection)?.label.toLowerCase()
              : 'character hook'}
          </p>
        )}
        {status === 'error' && <p className="character-hook-error">{error}</p>}

        {hook && (
          <div className="character-hook-fields">
            {HOOK_FIELDS.map(({ key, label }) => {
              const fieldId = `${baseId}-${key}`
              return (
                <div className="character-hook-field" key={key}>
                  <div className="character-hook-field-header">
                    <label htmlFor={fieldId}>{label}</label>
                    <button
                      type="button"
                      className="character-hook-button character-hook-button-small"
                      onClick={() => void generate(key)}
                      disabled={status === 'loading'}
                    >
                      Regenerate {label.toLowerCase()}
                    </button>
                  </div>
                  <textarea
                    id={fieldId}
                    value={hook[key]}
                    rows={key === 'hook' ? 3 : 2}
                    onChange={(event) => updateField(key, event.target.value)}
                    disabled={status === 'loading'}
                  />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
