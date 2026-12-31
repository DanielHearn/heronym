import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { THEMES, THEME_KEYS, type Gender } from './data'
import {
  buildName,
  makeId,
  type LockedNameParts,
  type NameParts,
  type NamePartKey,
} from './generator'
import { buildPlace } from './placeGenerator'
import { PLACE_KINDS, describeEntry, isPlaceKind, type PlaceKind } from './entryKinds'
import PinIcon from './components/PinIcon'
import LockIcon from './components/LockIcon'
import SettingsIcon from './components/SettingsIcon'
import HistoryIcon from './components/HistoryIcon'
import FitName from './components/FitName'
import FieldSelect from './components/FieldSelect'
import IconChoice from './components/IconChoice'
import ToggleGroup from './components/ToggleGroup'
import ComplexityControl from './components/ComplexityControl'
import Backstory, { type BackstoryTone } from './components/Backstory'
import CharacterHook, { type CharacterHookData } from './components/CharacterHook'
import FamilyTree, { type FamilyTreeMember } from './components/FamilyTree'
import Ledger, { type LedgerItem } from './components/Ledger'
import UpdateChangelog from './components/UpdateChangelog'
import { loadCharacterDetails, saveCharacterDetails } from './characterStorage'
import './App.less'

// Bumped: pinned-name shape changed (raceLabel/classLabel -> lineageLabel/
// callingLabel), so old stored pins wouldn't match the new type anyway.
const PIN_STORAGE_KEY = 'heronym:pinned:v2'
const HISTORY_STORAGE_KEY = 'heronym:history:v1'
const HISTORY_LIMIT = 30

type NameOptions = {
  first: boolean
  middle: boolean
  surname: boolean
  title: boolean
}

type NameEntry = LedgerItem

// The tabs above the name card
type NameGroup = 'character' | 'place'

// The side menus; only one can be open at a time.
enum Menu {
  Settings = 'settings',
  History = 'history',
  Pins = 'pins',
}

// Pins saved before name locking have no `parts`. Rebuild them from the stored
// name (first, middle, surname order, then the title) so the lock options show.
// Only the working copy gets these parts; the stored pin is left as it is.
function partsFromFull(entry: NameEntry): NameParts {
  const titleSplit = entry.full.match(/^(.*), the (.+)$/)
  const onlyTitle = !titleSplit && !!entry.callingLabel && entry.full.startsWith('The ')
  const base = titleSplit ? titleSplit[1] : onlyTitle ? '' : entry.full
  const title = titleSplit ? titleSplit[2] : onlyTitle ? entry.full.slice(4) : null

  const words = base ? base.split(' ') : []
  let first: string | null = null
  let middle: string | null = null
  let surname: string | null = null
  if (words.length === 1) {
    first = words[0]
  } else if (words.length === 2) {
    first = words[0]
    surname = words[1]
  } else if (words.length > 2) {
    first = words[0]
    middle = words.slice(1, -1).join(' ')
    surname = words[words.length - 1]
  }
  return { first, middle, surname, title }
}

function isNameEntry(value: unknown): value is NameEntry {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as NameEntry).id === 'string' &&
    typeof (value as NameEntry).full === 'string'
  )
}

export default function App() {
  const [theme, setTheme] = useState<string>('fantasy')
  const themeData = THEMES[theme]
  const lineageKeys = Object.keys(themeData.lineage)
  const callingKeys = themeData.calling ? Object.keys(themeData.calling) : []

  const [lineage, setLineage] = useState<string>('random')
  const [calling, setCalling] = useState<string>('random')
  const [gender, setGender] = useState<Gender>('any')
  const [opts, setOpts] = useState<NameOptions>({
    first: true,
    middle: false,
    surname: true,
    title: false,
  })
  const [group, setGroup] = useState<NameGroup>('character')
  const [placeKind, setPlaceKind] = useState<PlaceKind>('town')
  // Set when loading a saved name switches tabs, so the switch doesn't replace
  // the loaded name with a newly generated one.
  const skipNextGenerate = useRef(false)
  const [current, setCurrent] = useState<NameEntry | null>(null)
  const [exportTree, setExportTree] = useState<{ id: string; members: FamilyTreeMember[] } | null>(null)
  const [exportBackstory, setExportBackstory] = useState<{ id: string; text: string } | null>(null)
  const [exportDescription, setExportDescription] = useState<{ id: string; text: string } | null>(
    null,
  )
  const [exportCharacterHook, setExportCharacterHook] = useState<{
    id: string
    hook: CharacterHookData
  } | null>(null)
  const [backstoryTone, setBackstoryTone] = useState<BackstoryTone>('neutral')
  const [history, setHistory] = useState<NameEntry[]>(() => {
    try {
      const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY)
      const parsed: unknown = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed.filter(isNameEntry).slice(0, HISTORY_LIMIT) : []
    } catch {
      return []
    }
  })
  const [pinned, setPinned] = useState<NameEntry[]>(() => {
    try {
      const raw = window.localStorage.getItem(PIN_STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })
  const [reveal, setReveal] = useState(false)
  const [lockedParts, setLockedParts] = useState<LockedNameParts>({})
  const [complexity, setComplexity] = useState(1)
  // Side drawers (settings on mobile, history everywhere). One is open at a time.
  const [openMenu, setOpenMenu] = useState<Menu | null>(null)

  // Escape closes whichever drawer is open.
  useEffect(() => {
    if (!openMenu) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpenMenu(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [openMenu])

  useEffect(() => {
    try {
      window.localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(pinned))
    } catch {
      // storage unavailable (private browsing, quota, etc.) — pins just won't persist
    }
  }, [pinned])

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history))
    } catch {
      // storage unavailable — history just won't persist
    }
  }, [history])

  // Theme changes go through this handler so the theme and its dependent
  // selections update in one render. A separate effect would let the
  // generator run once with the new theme and the old lineage key.
  function changeTheme(next: string) {
    setTheme(next)
    setLineage('random')
    setCalling('random')
    if (!THEMES[next].calling) {
      setOpts((o) => (o.title ? { ...o, title: false } : o))
    }
  }

  useEffect(() => {
    if (skipNextGenerate.current) {
      skipNextGenerate.current = false
      return
    }
    generate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, lineage, calling, opts, complexity, gender, group, placeKind])

  const isPlaceTab = group === 'place'
  const canGenerate =
    isPlaceTab || opts.first || opts.middle || opts.surname || opts.title

  // The card only shows what belongs to the open tab. Clearing it here matters
  // when nothing can be generated to replace it.
  function changeGroup(next: NameGroup) {
    if (next === group) return
    setGroup(next)
    setCurrent(null)
  }

  function toggle(key: keyof NameOptions) {
    setOpts((o) => ({ ...o, [key]: !o[key] }))
  }

  function showGenerated(entry: Omit<NameEntry, 'id' | 'themeLabel'>) {
    const result: NameEntry = { ...entry, id: makeId(), themeLabel: themeData.label }
    setCurrent(result)
    setHistory((hist) => [result, ...hist].slice(0, HISTORY_LIMIT))
    setReveal(false)
    requestAnimationFrame(() => setReveal(true))
  }

  function generatePlace() {
    let place = buildPlace(theme, lineage, placeKind, complexity)
    // A few retries are enough to avoid showing the same place twice in a row.
    for (let i = 0; i < 5 && place.full === current?.full; i++) {
      place = buildPlace(theme, lineage, placeKind, complexity)
    }
    showGenerated(place)
  }

  function generate() {
    if (!canGenerate) return
    if (isPlaceTab) {
      generatePlace()
      return
    }
    const hasUnlockedPart =
      (opts.first && !lockedParts.first) ||
      (opts.middle && !lockedParts.middle) ||
      (opts.surname && !lockedParts.surname) ||
      (opts.title && !!themeData.calling && !lockedParts.title)
    if (!hasUnlockedPart && current?.full && !isPlaceKind(current.kind)) return

    let generated = buildName(
      theme,
      lineage,
      themeData.calling ? calling : null,
      opts,
      complexity,
      lockedParts,
      gender,
    )
    while (hasUnlockedPart && generated.full === current?.full) {
      generated = buildName(
        theme,
        lineage,
        themeData.calling ? calling : null,
        opts,
        complexity,
        lockedParts,
        gender,
      )
    }
    showGenerated({ ...generated, kind: 'character' })
  }

  function isPinned(id: string) {
    return pinned.some((p) => p.id === id)
  }
  function togglePin(item: LedgerItem | null | undefined) {
    if (!item || !item.full) return
    setPinned((p) =>
      p.some((x) => x.id === item.id)
        ? p.filter((x) => x.id !== item.id)
        : [item, ...p],
    )
  }
  function unpin(id: string) {
    setPinned((p) => p.filter((x) => x.id !== id))
  }

  function loadName(item: LedgerItem) {
    // Show the tab the saved name belongs to
    const nextGroup: NameGroup = isPlaceKind(item.kind) ? 'place' : 'character'
    const nextPlaceKind = isPlaceKind(item.kind) ? item.kind : placeKind
    if (nextGroup !== group || nextPlaceKind !== placeKind) {
      skipNextGenerate.current = true
      setGroup(nextGroup)
      setPlaceKind(nextPlaceKind)
    }
    if (nextGroup === 'place') {
      setCurrent(item)
      setReveal(false)
      requestAnimationFrame(() => setReveal(true))
      return
    }

    const loaded: NameEntry = { ...item, parts: item.parts ?? partsFromFull(item) }
    setCurrent(loaded)
    setLockedParts((locked) => {
      const next: LockedNameParts = {}
      const keys: NamePartKey[] = ['first', 'middle', 'surname', 'title']
      keys.forEach((key) => {
        const part = loaded.parts?.[key]
        if (locked[key] && part) {
          next[key] = {
            value: part,
            lineageLabel: loaded.lineageLabel,
            callingLabel: loaded.callingLabel,
          }
        }
      })
      return next
    })
    setReveal(false)
    requestAnimationFrame(() => setReveal(true))
  }

  function exportCurrent() {
    if (!current) return

    const tree =
      exportTree?.id === current.id && exportTree.members.length > 0
        ? exportTree.members.map(({ id, name, relationship, details, generation, parentIds }) => ({
            id,
            name,
            relationship,
            details,
            generation,
            parentIds,
          }))
        : undefined
    const exportData = {
      name: current.full,
      type: current.kind ?? 'character',
      theme: current.themeLabel ?? themeData.label,
      lineage: current.lineageLabel,
      calling: current.callingLabel,
      parts: current.parts,
      ...(tree ? { familyTree: tree } : {}),
      ...(exportBackstory?.id === current.id && exportBackstory.text
        ? { backstory: exportBackstory.text }
        : {}),
      ...(exportDescription?.id === current.id && exportDescription.text
        ? { description: exportDescription.text }
        : {}),
      ...(exportCharacterHook?.id === current.id
        ? { characterHook: exportCharacterHook.hook }
        : {}),
    }
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const filename = current.full
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    link.href = url
    link.download = `${filename || 'name'}.json`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  const updateExportTree = useCallback(
    (id: string, members: FamilyTreeMember[]) => {
      setExportTree(members.length ? { id, members } : null)
      if (members.length && current?.full) {
        saveCharacterDetails(current.full, { familyTree: members })
      }
    },
    [current?.full],
  )
  const updateExportBackstory = useCallback(
    (id: string, text: string | null) => {
      setExportBackstory(text ? { id, text } : null)
      if (text && current?.full) saveCharacterDetails(current.full, { backstory: text })
    },
    [current?.full],
  )
  const updateExportDescription = useCallback(
    (id: string, text: string | null) => {
      setExportDescription(text ? { id, text } : null)
      if (text && current?.full) {
        saveCharacterDetails(current.full, { description: text }, current)
      }
    },
    [current],
  )
  const updateExportCharacterHook = useCallback(
    (id: string, hook: CharacterHookData | null) => {
      setExportCharacterHook(hook ? { id, hook } : null)
      if (hook && current?.full) saveCharacterDetails(current.full, { characterHook: hook })
    },
    [current?.full],
  )

  const kicker = useMemo(() => {
    if (!current) return 'No name yet'
    return describeEntry(current)
  }, [current])
  const familyThemeKey =
    Object.keys(THEMES).find((key) => THEMES[key].label === current?.themeLabel) ?? theme
  const familyTheme = THEMES[familyThemeKey]
  const familyLineageKey =
    Object.keys(familyTheme.lineage).find(
      (key) => familyTheme.lineage[key].label === current?.lineageLabel,
    ) ?? Object.keys(familyTheme.lineage)[0]
  const familyCallingKey = familyTheme.calling
    ? Object.keys(familyTheme.calling).find(
        (key) => familyTheme.calling?.[key].label === current?.callingLabel,
      ) ?? null
    : null
  const characterDetails = useMemo(
    () => (current?.full ? loadCharacterDetails(current.full, current) : {}),
    [current],
  )

  return (
    <div className="wrap">
      <div className="masthead">
        <h1>Heronym</h1>
        <p>
          Generate fantasy, medieval, and sci-fi names for characters and places, then
          bring them to life with backstories, descriptions, and family trees. Built by{' '}
          <a href="https://danielhearn.co.uk">Daniel Hearn</a>
        </p>
      </div>

      <button
        type="button"
        className="drawer-toggle history-toggle"
        aria-controls="history-panel"
        aria-expanded={openMenu === Menu.History}
        aria-label={openMenu === Menu.History ? 'Close history' : 'Open history'}
        title={openMenu === Menu.History ? 'Close history' : 'Open history'}
        onClick={() => setOpenMenu((m) => (m === Menu.History ? null : Menu.History))}
      >
        <HistoryIcon />
      </button>

      <button
        type="button"
        className="drawer-toggle settings-toggle"
        aria-controls="settings-panel"
        aria-expanded={openMenu === Menu.Settings}
        aria-label={openMenu === Menu.Settings ? 'Close settings' : 'Open settings'}
        title={openMenu === Menu.Settings ? 'Close settings' : 'Open settings'}
        onClick={() => setOpenMenu((m) => (m === Menu.Settings ? null : Menu.Settings))}
      >
        <SettingsIcon />
      </button>

      <button
        type="button"
        className="drawer-toggle pins-toggle"
        aria-controls="pins-panel"
        aria-expanded={openMenu === Menu.Pins}
        aria-label={openMenu === Menu.Pins ? 'Close pinned names' : 'Open pinned names'}
        title={openMenu === Menu.Pins ? 'Close pinned names' : 'Open pinned names'}
        onClick={() => setOpenMenu((m) => (m === Menu.Pins ? null : Menu.Pins))}
      >
        <PinIcon filled={false} />
      </button>

      <div
        className={`drawer-backdrop${openMenu ? ' open' : ''}`}
        aria-hidden="true"
        onClick={() => setOpenMenu(null)}
      />

      <aside id="history-panel" className={`side-drawer history-drawer${openMenu === Menu.History ? ' open' : ''}`}>
        <Ledger
          className="history-ledger"
          title="Recently generated"
          items={history}
          isPinned={isPinned}
          onSelect={(item) => {
            loadName(item)
            setOpenMenu(null)
          }}
          onTogglePin={togglePin}
          emptyText="Names you generate will be recorded here"
        />
      </aside>

      <aside id="pins-panel" className={`side-drawer pins-drawer${openMenu === Menu.Pins ? ' open' : ''}`}>
        <Ledger
          className="pins-ledger"
          title="Pinned"
          items={pinned}
          isPinned={isPinned}
          onSelect={(item) => {
            loadName(item)
            setOpenMenu(null)
          }}
          onUnpin={unpin}
          emptyText="Pin a name to keep it safe"
        />
      </aside>

      <div className="layout">
        <div id="settings-panel" className={`panel${openMenu === Menu.Settings ? ' open' : ''}`}>
          <div className="panel-heading">
            <h2>Settings</h2>
          </div>

          <div className="options-content">
            <IconChoice
              label="Theme"
              value={theme}
              options={THEME_KEYS.map((k) => ({
                value: k,
                label: THEMES[k].label,
                icon: THEMES[k].icon ?? 'book',
              }))}
              columns={3}
              onChange={changeTheme}
            />

            <FieldSelect
              id="lineage-select"
              label={themeData.lineageLabel}
              value={lineage}
              options={[
                ...lineageKeys.map((k) => ({ value: k, label: themeData.lineage[k].label })),
                { value: 'random', label: 'Random' },
              ]}
              searchable
              onChange={setLineage}
            />

            {!isPlaceTab && themeData.calling && (
              <FieldSelect
                id="calling-select"
                label={themeData.callingLabel ?? 'Calling'}
                value={calling}
                options={[
                  ...callingKeys.map((k) => ({ value: k, label: themeData.calling![k].label })),
                  { value: 'random', label: 'Random' },
                ]}
                searchable
                onChange={setCalling}
              />
            )}

            {!isPlaceTab && (
              <>
                <IconChoice
                  label="Gender"
                  value={gender}
                  options={[
                    { value: 'any', label: 'Any', icon: 'any' },
                    { value: 'masculine', label: 'Masculine', icon: 'masculine' },
                    { value: 'feminine', label: 'Feminine', icon: 'feminine' },
                    { value: 'neutral', label: 'Neutral', icon: 'neutral' },
                  ]}
                  iconOnly
                  onChange={setGender}
                />

                <h2 style={{ marginTop: '26px' }}>Name parts</h2>
                <ToggleGroup opts={opts} onToggle={toggle} titleEnabled={!!themeData.calling} />
              </>
            )}

            <h2 style={{ marginTop: '26px' }}>Complexity</h2>
            <ComplexityControl value={complexity} max={3} onChange={setComplexity} />

            <p className="hint">
              {isPlaceTab
                ? 'Higher settings make longer, more descriptive names.'
                : 'Higher settings make longer names from more syllables.'}
            </p>
          </div>
          <button
            type="button"
            className="family-tree-button"
            onClick={exportCurrent}
            disabled={!current}
          >
            Export JSON
          </button>

          <div className="settings-footer">
            <UpdateChangelog />
          </div>

          <p className="settings-credit">
            Built by <a href="https://danielhearn.co.uk">Daniel Hearn</a>
          </p>
        </div>

        <div className="stage">
          <IconChoice
            className="kind-tabs"
            label="What to name"
            hideLabel
            value={group}
            options={[
              { value: 'character', label: 'Character', icon: 'character' },
              { value: 'place', label: 'Place', icon: 'place' },
            ]}
            onChange={changeGroup}
          />
          {isPlaceTab && (
            <IconChoice
              className="place-tabs"
              label="Type of place"
              hideLabel
              value={placeKind}
              options={PLACE_KINDS.map((kind) => ({ ...kind, icon: kind.value }))}
              onChange={setPlaceKind}
            />
          )}

          <div className={`scroll${reveal ? ' reveal' : ''}`}>
            {current && current.full && (
              <button
                className={`pin-btn${isPinned(current.id) ? ' pinned' : ''}`}
                onClick={() => togglePin(current)}
                aria-label={isPinned(current.id) ? 'Unpin this name' : 'Pin this name'}
                title={isPinned(current.id) ? 'Unpin' : 'Pin for safekeeping'}
              >
                <PinIcon filled={isPinned(current.id)} />
              </button>
            )}
            <div className="kicker">{kicker}</div>
            {current && current.full ? (
              <>
                <FitName name={current.full} />
                {current.parts && (
                  <>
                    <div className="name-part-locks" aria-label="Lock name parts">
                      {(
                        [
                          ['first', 'First name'],
                          ['middle', 'Middle name'],
                          ['surname', 'Surname'],
                          ['title', 'Title'],
                        ] as const
                      ).map(([key, label]) => {
                        const value = current.parts?.[key]
                        if (!value) return null
                        const isLocked = lockedParts[key] !== undefined
                        const lockedSource = lockedParts[key]
                        const sourceLabel = lockedSource
                          ? `${lockedSource.lineageLabel}${lockedSource.callingLabel ? `, ${lockedSource.callingLabel}` : ''}`
                          : ''
                        return (
                          <button
                            key={key}
                            type="button"
                            className={`name-part-lock${isLocked ? ' locked' : ''}`}
                            aria-pressed={isLocked}
                            aria-label={`${isLocked ? 'Unlock' : 'Lock'} ${label.toLowerCase()} (${value})${lockedSource ? ` from ${sourceLabel}` : ''}`}
                            title={`${isLocked ? 'Unlock' : 'Lock'} ${label.toLowerCase()}${lockedSource ? ` from ${sourceLabel}` : ''}`}
                            onClick={() =>
                              setLockedParts((locked) => {
                                if (locked[key] !== undefined) {
                                  const next = { ...locked }
                                  delete next[key]
                                  return next
                                }
                                return {
                                  ...locked,
                                  [key]: {
                                    value,
                                    lineageLabel: current.lineageLabel,
                                    callingLabel: current.callingLabel,
                                  },
                                }
                              })
                            }
                          >
                            <span>{label}</span>
                            <LockIcon locked={isLocked} />
                            {lockedSource && <small className="name-part-source">From {sourceLabel}</small>}
                          </button>
                        )
                      })}
                    </div>
                    <p className="name-lock-hint">Lock parts to keep them when generating.</p>
                  </>
                )}
              </>
            ) : (
              <div className="placeholder">
                {canGenerate ? 'Press Generate name to start' : 'Choose at least one name part'}
              </div>
            )}
          </div>

          <button
            type="button"
            className="generate-btn"
            onClick={generate}
            disabled={!canGenerate}
          >
            Generate {isPlaceTab ? placeKind : 'name'}
          </button>

          {current && current.full && isPlaceKind(current.kind) && (
            <Backstory
              key={`description-${current.id}`}
              kind={current.kind}
              name={current.full}
              lineageLabel={current.lineageLabel}
              callingLabel={null}
              themeLabel={current.themeLabel ?? themeData.label}
              sourceId={current.id}
              tone={backstoryTone}
              initialText={characterDetails.description}
              onToneChange={setBackstoryTone}
              onTextChange={updateExportDescription}
            />
          )}

          {current && current.full && !isPlaceKind(current.kind) && (
            <>
              <Backstory
                key={`backstory-${current.id}`}
                name={current.full}
                lineageLabel={current.lineageLabel}
                callingLabel={current.callingLabel}
                themeLabel={current.themeLabel ?? themeData.label}
                sourceId={current.id}
                tone={backstoryTone}
                initialText={characterDetails.backstory}
                onToneChange={setBackstoryTone}
                onTextChange={updateExportBackstory}
              />
              <CharacterHook
                key={`character-hook-${current.id}`}
                name={current.full}
                lineageLabel={current.lineageLabel}
                callingLabel={current.callingLabel}
                themeLabel={current.themeLabel ?? themeData.label}
                sourceId={current.id}
                tone={backstoryTone}
                initialHook={characterDetails.characterHook}
                onHookChange={updateExportCharacterHook}
              />
              <FamilyTree
                key={`family-tree-${current.id}`}
                name={current.full}
                lineageLabel={current.lineageLabel}
                callingLabel={current.callingLabel}
                themeLabel={current.themeLabel ?? themeData.label}
                themeKey={familyThemeKey}
                lineageKey={familyLineageKey}
                callingKey={familyCallingKey}
                complexity={complexity}
                hasSurname={opts.surname}
                gender={gender}
                sourceId={current.id}
                initialMembers={characterDetails.familyTree}
                onMembersChange={updateExportTree}
              />
            </>
          )}

        </div>
      </div>
    </div>
  )
}