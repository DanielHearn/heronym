import { useEffect, useState } from 'react'
import FieldSelect from '../FieldSelect'
import SectionArrow from '../SectionArrow'
import { REQUEST_LIMIT, TONES, requestAi, useRequestLimit, type Tone } from '../../ai'
import type { PlaceKind } from '../../entryKinds'
import './PlaceDescription.less'

type PlaceDescriptionProps = {
  name: string
  kind: PlaceKind
  lineageLabel: string
  themeLabel: string
  sourceId: string
  tone: Tone
  initialText?: string
  onToneChange: (tone: Tone) => void
  onTextChange: (sourceId: string, text: string | null) => void
}

type Status = 'idle' | 'loading' | 'done' | 'error'

export default function PlaceDescription({
  name,
  kind,
  lineageLabel,
  themeLabel,
  sourceId,
  tone,
  initialText,
  onToneChange,
  onTextChange,
}: PlaceDescriptionProps) {
  const [panelOpen, setPanelOpen] = useState(true)
  const [status, setStatus] = useState<Status>(initialText ? 'done' : 'idle')
  const [text, setText] = useState(initialText ?? '')
  const [error, setError] = useState('')
  const { reserve, retrySeconds } = useRequestLimit()

  useEffect(() => {
    onTextChange(sourceId, text || null)
  }, [onTextChange, sourceId, text])

  async function generate() {
    setError('')
    if (!reserve()) return

    setStatus('loading')
    setText('')

    try {
      const data = await requestAi({
        type: 'description',
        kind,
        name,
        lineageLabel,
        themeLabel,
        tone,
      })
      if (typeof data.text !== 'string' || !data.text.trim()) {
        throw new Error('The AI returned an empty description.')
      }
      setText(data.text.trim())
      setStatus('done')
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Error generating description')
      setStatus('error')
    }
  }

  return (
    <section className="place-description-panel" aria-labelledby="place-description-title">
      <div className="place-description-heading">
        <h2 id="place-description-title">Description</h2>
        <button
          type="button"
          className="place-description-toggle"
          aria-label={`${panelOpen ? 'Hide' : 'Show'} description`}
          aria-expanded={panelOpen}
          aria-controls="place-description-content"
          onClick={() => setPanelOpen((open) => !open)}
        >
          <SectionArrow direction={panelOpen ? 'up' : 'down'} />
        </button>
      </div>

      <div id="place-description-content" className="place-description-content" hidden={!panelOpen}>
        <div className="place-description-tone">
          <FieldSelect
            id="place-description-tone-select"
            label="Tone"
            value={tone}
            options={TONES}
            onChange={(value) => onToneChange(value as Tone)}
          />
        </div>

        {status === 'idle' && (
          <button type="button" className="place-description-btn" onClick={generate}>
            Generate description
          </button>
        )}

        {status === 'loading' && <p className="place-description-hint">Generating description</p>}

        {status === 'done' && <p className="place-description-text">{text}</p>}

        {retrySeconds > 0 && (
          <p className="place-description-error">
            You can generate up to {REQUEST_LIMIT} times per minute. Try again in {retrySeconds}{' '}
            {retrySeconds === 1 ? 'second' : 'seconds'}.
          </p>
        )}

        {status === 'error' && error && <p className="place-description-error">{error}</p>}

        {(status === 'done' || status === 'error') && (
          <button
            type="button"
            className="place-description-btn place-description-btn-small"
            onClick={generate}
          >
            Regenerate description
          </button>
        )}
      </div>
    </section>
  )
}
