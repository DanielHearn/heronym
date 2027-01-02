import { useEffect, useState } from 'react'
import { REQUEST_LIMIT, requestAi, useRequestLimit, type Tone } from '../../ai'
import type { Gender } from '../../data'
import { loadPortrait, savePortrait, shrinkPortrait } from '../../portrait'
import './Portrait.less'

type PortraitProps = {
  name: string
  lineageLabel: string
  callingLabel: string | null
  themeLabel: string
  gender: Gender
  tone: Tone
}

export default function Portrait({
  name,
  lineageLabel,
  callingLabel,
  themeLabel,
  gender,
  tone,
}: PortraitProps) {
  const [portrait, setPortrait] = useState<Blob | null>(null)
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { reserve, retrySeconds } = useRequestLimit()

  useEffect(() => {
    let cancelled = false
    void loadPortrait(name).then((saved) => {
      if (!cancelled && saved) setPortrait(saved)
    })
    return () => {
      cancelled = true
    }
  }, [name])

  useEffect(() => {
    if (!portrait) return
    const next = URL.createObjectURL(portrait)
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [portrait])

  async function generate() {
    setError('')
    if (!reserve()) return
    setLoading(true)
    try {
      const data = await requestAi({
        type: 'portrait',
        lineageLabel,
        callingLabel,
        themeLabel,
        gender,
        tone,
      })
      if (typeof data.image !== 'string') throw new Error('The AI returned no image.')
      const next = await shrinkPortrait(data.image)
      setPortrait(next)
      await savePortrait(name, next)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Error generating portrait')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="portrait-panel" aria-labelledby="portrait-title">
      <div className="portrait-heading">
        <h2 id="portrait-title">Portrait</h2>
        {url && (
          <a
            className="portrait-button-small"
            href={url}
            download={`${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'portrait'}.jpg`}
          >
            Download
          </a>
        )}
      </div>

      <div className="portrait-content">
        {url && <img src={url} width={512} height={512} alt={`Portrait of ${name}`} />}
        <div role="status">{loading && <p className="portrait-hint">Painting portrait</p>}</div>
        {retrySeconds > 0 && (
          <p className="portrait-error">
            You can generate up to {REQUEST_LIMIT} times per minute. Try again in {retrySeconds}{' '}
            {retrySeconds === 1 ? 'second' : 'seconds'}.
          </p>
        )}
        {error && <p className="portrait-error">{error}</p>}
        <button
          type="button"
          className="portrait-button"
          onClick={() => void generate()}
          disabled={loading}
        >
          {url ? 'Regenerate portrait' : 'Generate portrait'}
        </button>
      </div>
    </section>
  )
}
