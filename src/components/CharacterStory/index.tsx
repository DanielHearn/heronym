import { useEffect, useId, useState } from 'react'
import FieldSelect from '../FieldSelect'
import SectionArrow from '../SectionArrow'
import { REQUEST_LIMIT, TONES, requestAi, useRequestLimit, type Tone } from '../../ai'
import './CharacterStory.less'

export type CharacterHookData = {
  hook: string
  motivation: string
  flaw: string
  secret: string
}

export type CharacterStoryData = CharacterHookData & { backstory: string }

type StoryField = keyof CharacterStoryData
type Status = 'idle' | 'loading' | 'error'

const STORY_FIELDS: { key: StoryField; label: string; rows: number }[] = [
  { key: 'backstory', label: 'Backstory', rows: 5 },
  { key: 'hook', label: 'Hook', rows: 3 },
  { key: 'motivation', label: 'Motivation', rows: 2 },
  { key: 'flaw', label: 'Flaw', rows: 2 },
  { key: 'secret', label: 'Secret', rows: 2 },
]

const EMPTY_STORY: CharacterStoryData = {
  backstory: '',
  hook: '',
  motivation: '',
  flaw: '',
  secret: '',
}

type CharacterStoryProps = {
  name: string
  lineageLabel: string
  callingLabel: string | null
  themeLabel: string
  sourceId: string
  tone: Tone
  // Names saved before these were written together may have only one of them
  initialBackstory?: string
  initialHook?: CharacterHookData
  onToneChange: (tone: Tone) => void
  onStoryChange: (sourceId: string, story: CharacterStoryData | null) => void
}

function isCharacterStory(value: unknown): value is CharacterStoryData {
  return (
    typeof value === 'object' &&
    value !== null &&
    STORY_FIELDS.every(
      ({ key }) => typeof (value as Record<StoryField, unknown>)[key] === 'string',
    )
  )
}

export default function CharacterStory({
  name,
  lineageLabel,
  callingLabel,
  themeLabel,
  sourceId,
  tone,
  initialBackstory,
  initialHook,
  onToneChange,
  onStoryChange,
}: CharacterStoryProps) {
  const [panelOpen, setPanelOpen] = useState(true)
  const [story, setStory] = useState<CharacterStoryData | null>(() => {
    const saved = { ...EMPTY_STORY, ...initialHook, backstory: initialBackstory ?? '' }
    return STORY_FIELDS.some(({ key }) => saved[key]) ? saved : null
  })
  const [status, setStatus] = useState<Status>('idle')
  const [loadingField, setLoadingField] = useState<StoryField | null>(null)
  const [error, setError] = useState('')
  const { reserve, retrySeconds } = useRequestLimit()
  const baseId = useId()
  const contentId = `${baseId}-content`

  useEffect(() => {
    onStoryChange(sourceId, story)
  }, [story, onStoryChange, sourceId])

  async function generate(section?: StoryField) {
    setError('')
    // Rewriting one field is cheap, so only full generations count
    if (!section && !reserve()) return

    setLoadingField(section ?? null)
    setStatus('loading')

    try {
      const data = await requestAi({
        type: 'character',
        ...(section ? { section, context: story ?? {} } : {}),
        name,
        lineageLabel,
        callingLabel,
        themeLabel,
        tone,
      })

      if (section) {
        const text = typeof data.text === 'string' ? data.text.trim() : ''
        if (!text) throw new Error('The AI returned an empty response.')
        setStory((current) => ({ ...(current ?? EMPTY_STORY), [section]: text }))
      } else {
        if (!isCharacterStory(data.character)) {
          throw new Error('The AI returned an invalid response.')
        }
        setStory(data.character)
      }
      setStatus('idle')
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Error generating backstory and hook')
      setStatus('error')
    }
  }

  function updateField(key: StoryField, value: string) {
    setStory((current) => (current ? { ...current, [key]: value } : current))
  }

  return (
    <section className="character-story-panel" aria-labelledby="character-story-title">
      <div className="character-story-heading">
        <h2 id="character-story-title">Backstory and hook</h2>
        <div className="character-story-heading-actions">
          {story && (
            <button
              type="button"
              className="character-story-button-small"
              onClick={() => void generate()}
              disabled={status === 'loading'}
            >
              Regenerate all
            </button>
          )}
          <button
            type="button"
            className="character-story-toggle"
            aria-label={`${panelOpen ? 'Hide' : 'Show'} backstory and hook`}
            aria-expanded={panelOpen}
            aria-controls={contentId}
            onClick={() => setPanelOpen((open) => !open)}
          >
            <SectionArrow direction={panelOpen ? 'up' : 'down'} />
          </button>
        </div>
      </div>

      <div id={contentId} className="character-story-content" hidden={!panelOpen}>
        <div className="character-story-tone">
          <FieldSelect
            id="character-story-tone-select"
            label="Tone"
            value={tone}
            options={TONES}
            onChange={(value) => onToneChange(value as Tone)}
          />
        </div>

        {!story && status !== 'loading' && (
          <button
            type="button"
            className="character-story-button"
            onClick={() => void generate()}
          >
            {status === 'error' ? 'Try again' : 'Generate backstory and hook'}
          </button>
        )}

        <div role="status">
          {status === 'loading' && (
            <p className="character-story-hint">
              Generating{' '}
              {STORY_FIELDS.find(({ key }) => key === loadingField)?.label.toLowerCase() ??
                'backstory and hook'}
            </p>
          )}
        </div>
        {retrySeconds > 0 && (
          <p className="character-story-error">
            You can generate up to {REQUEST_LIMIT} times per minute. Try again in {retrySeconds}{' '}
            {retrySeconds === 1 ? 'second' : 'seconds'}.
          </p>
        )}
        {status === 'error' && error && <p className="character-story-error">{error}</p>}

        {story && (
          <div className="character-story-fields">
            {STORY_FIELDS.map(({ key, label, rows }) => {
              const fieldId = `${baseId}-${key}`
              return (
                <div className="character-story-field" key={key}>
                  <div className="character-story-field-header">
                    <label htmlFor={fieldId}>{label}</label>
                    <button
                      type="button"
                      className="character-story-button-small"
                      aria-label={`${story[key] ? 'Regenerate' : 'Generate'} ${label.toLowerCase()}`}
                      onClick={() => void generate(key)}
                      disabled={status === 'loading'}
                    >
                      {story[key] ? 'Regenerate' : 'Generate'}
                    </button>
                  </div>
                  <textarea
                    id={fieldId}
                    value={story[key]}
                    rows={rows}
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
