// Everything a visitor sends is checked here before it can reach a model.
// The Origin header is easy to fake, so nothing below trusts the site to have
// sent a well-formed request.
import { THEMES } from '../src/data/index.ts'

// Room for five story fields of 1,000 non-Latin characters
export const MAX_BODY_BYTES = 20_000
const MAX_NAME_LENGTH = 120
const MAX_NAME_WORDS = 10
// Letters, numbers, spaces and the punctuation names use
const NAME_PATTERN = /^[\p{L}\p{M}\p{N} '’".,-]+$/u

// Removes control and invisible characters (which can hide instructions),
// flattens whitespace and caps the length.
export function cleanText(value, maxLength) {
  if (typeof value !== 'string') return ''
  const text = value
    .normalize('NFKC')
    .replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Zl}\p{Zp}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return Array.from(text).slice(0, maxLength).join('').trim()
}

// Returns '' for anything that doesn't look like a name
export function cleanName(value) {
  const name = cleanText(value, MAX_NAME_LENGTH + 1)
  if (name.length > MAX_NAME_LENGTH || name.split(' ').length > MAX_NAME_WORDS) return ''
  return NAME_PATTERN.test(name) ? name : ''
}

// The labels must be ones the site offers, so they can't carry a prompt. Read
// from the site's own data, so a new theme or race needs no change here.
export function knownLabels({ themeLabel, lineageLabel, callingLabel }) {
  const theme = Object.values(THEMES).find((entry) => entry.label === themeLabel)
  if (!theme) return null
  const has = (entries, label) => Object.values(entries ?? {}).some((entry) => entry.label === label)
  if (!has(theme.lineage, lineageLabel)) return null
  if (callingLabel && !has(theme.calling, callingLabel)) return null
  return { themeLabel, lineageLabel, callingLabel: callingLabel || null }
}

// Reads a JSON object, refusing anything oversized. Returns { payload } or
// { status, error }.
export async function readPayload(request) {
  const tooLarge = { status: 413, error: 'request too large' }
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) return tooLarge
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) {
    return { status: 415, error: 'expected a JSON body' }
  }

  const chunks = []
  let size = 0
  // Counted as it arrives, as Content-Length can be missing
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength
    if (size > MAX_BODY_BYTES) return tooLarge
    chunks.push(chunk)
  }

  try {
    const payload = JSON.parse(await new Blob(chunks).text())
    if (payload && typeof payload === 'object' && !Array.isArray(payload)) return { payload }
  } catch {
    // Reported below
  }
  return { status: 400, error: 'invalid JSON body' }
}
