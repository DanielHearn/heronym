import type { Gender } from '../../data'
import PinIcon from '../PinIcon'
import ChoiceIcon from '../ChoiceIcon'
import { describeEntry, type EntryKind } from '../../entryKinds'
import type { NameParts } from '../../generator'
import './Ledger.less'

export type LedgerItem = {
  id: string
  full: string
  // Missing on entries saved before places existed, which are all characters
  kind?: EntryKind
  lineageLabel: string
  callingLabel: string | null
  themeLabel?: string
  parts?: NameParts
  // The setting a character was generated with, used for portraits
  gender?: Gender
}

type LedgerProps = {
  title: string
  items: LedgerItem[]
  isPinned: (id: string) => boolean
  onSelect: (item: LedgerItem) => void
  onTogglePin?: (item: LedgerItem) => void
  onUnpin?: (id: string) => void
  emptyText: string
  className?: string
  maxItems?: number
}

export default function Ledger({
  title,
  items,
  isPinned,
  onSelect,
  onTogglePin,
  onUnpin,
  emptyText,
  className = '',
  maxItems,
}: LedgerProps) {
  const displayedItems = maxItems !== undefined ? items.slice(0, maxItems) : items

  return (
    <div className={`ledger ${className}`.trim()}>
      <h3>{title}</h3>
      {displayedItems.length ? (
        <ul className="ledger-list">
          {displayedItems.map((item) => {
            const pinned = isPinned(item.id)
            const handlePinClick = onUnpin ? () => onUnpin(item.id) : () => onTogglePin?.(item)

            return (
              <li key={item.id}>
                <button
                  className="lname"
                  type="button"
                  onClick={() => onSelect(item)}
                  aria-label={`Load ${item.full} into the name display`}
                  title={`Load ${item.full}`}
                >
                  <ChoiceIcon name={item.kind ?? 'character'} />
                  <div>
                    <span className="lname-text">{item.full || '(empty)'}</span>
                    <span className="ltag">{describeEntry(item)}</span>
                  </div>

                  <span className="load-hint" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path
                        d="M14 4h5v16h-5M3 12h11m-4-4 4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                      />
                    </svg>
                    Load
                  </span>
                </button>

                <button
                  className={`row-pin${pinned ? ' pinned' : ''}`}
                  onClick={handlePinClick}
                  aria-label={
                    onUnpin ? 'Unpin this name' : pinned ? 'Unpin this name' : 'Pin this name'
                  }
                  title={onUnpin ? 'Unpin' : pinned ? 'Unpin' : 'Pin for safekeeping'}
                >
                  <PinIcon filled={onUnpin ? true : pinned} />
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="empty-ledger">{emptyText}</div>
      )}
    </div>
  )
}
