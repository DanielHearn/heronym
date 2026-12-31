// What a generated name belongs to. Entries saved before places existed have no
// kind, so a missing kind always means a character.
export type PlaceKind = 'building' | 'town' | 'city' | 'country'
export type EntryKind = 'character' | PlaceKind

export const PLACE_KINDS: { value: PlaceKind; label: string }[] = [
  { value: 'building', label: 'Building' },
  { value: 'town', label: 'Town' },
  { value: 'city', label: 'City' },
  { value: 'country', label: 'Country' },
]

export function isPlaceKind(value: unknown): value is PlaceKind {
  return PLACE_KINDS.some((kind) => kind.value === value)
}

type Described = {
  kind?: EntryKind
  lineageLabel: string
  callingLabel: string | null
}

// The line shown with a name: "Dwarf, Warrior" or "Dwarf town".
export function describeEntry({ kind, lineageLabel, callingLabel }: Described): string {
  if (isPlaceKind(kind)) return `${lineageLabel} ${kind}`
  return callingLabel ? `${lineageLabel}, ${callingLabel}` : lineageLabel
}
