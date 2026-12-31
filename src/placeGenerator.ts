import { THEMES } from './data'
import { placeBank, placeStyle, type PlaceBank, type PlaceStyle } from './data/places'
import type { PlaceKind } from './entryKinds'
import { pick } from './generator'

const VOWELS = 'aeiou'

// Joins a root and ending the way real place names wear down: "East" + "ton"
// gives "Easton", and "Cydonia" + "opolis" gives "Cydonopolis".
export function joinPlace(root: string, ending: string): string {
  if (/^[^a-z]/i.test(ending)) return root + ending
  const last = root.slice(-1).toLowerCase()
  if (VOWELS.includes(ending[0])) {
    let stem = root
    while (stem.length > 3 && VOWELS.includes(stem.slice(-1))) stem = stem.slice(0, -1)
    if (stem === root && last === ending[0]) stem = root.slice(0, -1)
    return stem + ending
  }
  // An "h" or a "th"-style pair is its own sound, so "Ash" + "haven" keeps both.
  const collapses = last === ending[0] && !/^(h|[cst]h)/.test(ending)
  return (collapses ? root.slice(0, -1) : root) + ending
}

// Words that can appear twice in a name without sounding like an echo
const JOINING_WORDS = ['#', 'the', 'of', 'by', 'on', 'at', 'under', 'beneath', 'beyond']

function words(phrase: string): string[] {
  return phrase
    .toLowerCase()
    .split(' ')
    .filter((word) => !JOINING_WORDS.includes(word))
}

// Avoids echoes such as "Thornmere by the Mere", "Port Ashport" or "Moon Moonwell".
function pickUnused(phrases: string[], name: string): string {
  const taken = words(name)
  const unused = phrases.filter((phrase) =>
    words(phrase).every((word) =>
      taken.every((other) => !other.includes(word) && !word.includes(other)),
    ),
  )
  return pick(unused.length ? unused : phrases)
}

function compound(roots: string[], ends: string[]): string {
  const root: string = pick(roots)
  // Skip endings that repeat the root, such as "Hollow" + "hollow".
  const usable = ends.filter((end) => end.trim().toLowerCase() !== root.toLowerCase())
  return joinPlace(root, pick(usable.length ? usable : ends))
}

function settlement(ends: string[], bank: PlaceBank, style: PlaceStyle, complexity: number) {
  const name = compound(bank.roots, ends)
  if (complexity <= 1) return name
  if (complexity === 2) return `${pickUnused(style.qualifiers, name)} ${name}`
  return `${name} ${pickUnused(style.epithets, name)}`
}

function building(bank: PlaceBank, style: PlaceStyle, complexity: number): string {
  if (complexity <= 1) {
    if (Math.random() < 0.5) {
      const adjective: string = pick(style.signAdjectives)
      return `The ${adjective} ${pickUnused(bank.signs, adjective)}`
    }
    const root: string = pick(bank.roots)
    return `${root} ${pickUnused(bank.halls, root)}`
  }
  const place = compound(bank.roots, bank.town)
  if (complexity === 2) return `${place} ${pickUnused(bank.halls, place)}`
  const adjective = pickUnused(style.signAdjectives, place)
  return `The ${adjective} ${pickUnused(bank.signs, `${adjective} ${place}`)} of ${place}`
}

function country(bank: PlaceBank, style: PlaceStyle, complexity: number): string {
  const name = compound(bank.roots, bank.country)
  if (complexity <= 1) return name
  // Realm patterns supply their own second word, so they need a one-word name.
  // A culture with only two-word country names lends its bare root instead.
  const single = bank.country.filter((end) => !end.startsWith(' '))
  const base: string = single.length ? compound(bank.roots, single) : pick(bank.roots)
  const realm = pickUnused(style.realms, base).replace('#', base)
  return complexity === 2 ? realm : `${realm} and ${compound(bank.roots, bank.city)}`
}

export function buildPlace(
  themeKey: string,
  lineageKey: string,
  kind: PlaceKind,
  complexity: number,
) {
  const { lineage: lineages } = THEMES[themeKey]
  const key: string = lineages[lineageKey] ? lineageKey : pick(Object.keys(lineages))
  const lineage = lineages[key]
  const bank = placeBank(themeKey, key, lineage.surname)
  const style = placeStyle(themeKey)

  let full: string
  if (kind === 'building') full = building(bank, style, complexity)
  else if (kind === 'country') full = country(bank, style, complexity)
  else full = settlement(bank[kind], bank, style, complexity)

  return { full, kind, lineageLabel: lineage.label, callingLabel: null }
}
