import type { CharacterHookData } from './components/CharacterStory'
import type { FamilyTreeMember } from './components/FamilyTree'
import { isPlaceKind, type EntryKind } from './entryKinds'

const STORAGE_KEY = 'heronym:character-details:v1'
const STORAGE_VERSION = 1

export type CharacterDetails = {
  backstory?: string
  characterHook?: CharacterHookData
  familyTree?: FamilyTreeMember[]
  // Places only
  description?: string
}

type CharacterDetailsStore = {
  version: 1
  characters: Record<string, CharacterDetails>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isCharacterHook(value: unknown): value is CharacterHookData {
  return (
    isRecord(value) &&
    typeof value.hook === 'string' &&
    typeof value.motivation === 'string' &&
    typeof value.flaw === 'string' &&
    typeof value.secret === 'string'
  )
}

function isFamilyTreeMember(value: unknown): value is FamilyTreeMember {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.relationship === 'string' &&
    typeof value.details === 'string' &&
    typeof value.generation === 'number' &&
    Array.isArray(value.parentIds) &&
    value.parentIds.every((parentId) => typeof parentId === 'string') &&
    typeof value.surname === 'string'
  )
}

function parseStore(raw: string): CharacterDetailsStore | null {
  const parsed: unknown = JSON.parse(raw)
  if (!isRecord(parsed) || parsed.version !== STORAGE_VERSION || !isRecord(parsed.characters)) {
    console.warn('Character details were not loaded: unsupported or invalid storage version.')
    return null
  }

  const characters: Record<string, CharacterDetails> = {}
  Object.entries(parsed.characters).forEach(([name, value]) => {
    if (!isRecord(value)) return

    const details: CharacterDetails = {}
    if (typeof value.backstory === 'string') details.backstory = value.backstory
    if (isCharacterHook(value.characterHook)) details.characterHook = value.characterHook
    if (Array.isArray(value.familyTree) && value.familyTree.every(isFamilyTreeMember)) {
      details.familyTree = value.familyTree
    }
    if (typeof value.description === 'string') details.description = value.description
    characters[name] = details
  })

  return { version: STORAGE_VERSION, characters }
}

function readStore(): CharacterDetailsStore | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? parseStore(raw) : { version: STORAGE_VERSION, characters: {} }
  } catch (error) {
    console.warn('Character details could not be read from local storage.', error)
    return null
  }
}

// What tells apart two places that share a name
type Origin = { kind?: EntryKind; themeLabel?: string; lineageLabel?: string }

// Places get their own key so a town can't pick up the backstory of a character
// with the same name, or the description of a same-named town from another
// theme or culture. Characters keep the plain name, as already saved.
function detailsKey(name: string, { kind, themeLabel, lineageLabel }: Origin = {}): string {
  return isPlaceKind(kind) ? [kind, themeLabel, lineageLabel, name].join(':') : name
}

export function loadCharacterDetails(name: string, origin?: Origin): CharacterDetails {
  if (!name) return {}
  return readStore()?.characters[detailsKey(name, origin)] ?? {}
}

export function saveCharacterDetails(
  name: string,
  updates: CharacterDetails,
  origin?: Origin,
): void {
  if (!name || !Object.values(updates).some((value) => value !== undefined)) return

  const store = readStore()
  if (!store) return

  const key = detailsKey(name, origin)
  const details = { ...store.characters[key] }
  if (updates.backstory !== undefined) details.backstory = updates.backstory
  if (updates.characterHook !== undefined) details.characterHook = updates.characterHook
  if (updates.familyTree !== undefined) details.familyTree = updates.familyTree
  if (updates.description !== undefined) details.description = updates.description
  store.characters[key] = details

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
  } catch (error) {
    console.warn('Character details could not be saved to local storage.', error)
  }
}
