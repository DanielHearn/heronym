import ChoiceIcon, { type ChoiceIconName } from '../ChoiceIcon'
import './IconChoice.less'

type IconChoiceOption<T extends string> = {
  value: T
  label: string
  icon: ChoiceIconName
}

type IconChoiceProps<T extends string> = {
  label: string
  value: T
  options: IconChoiceOption<T>[]
  // Buttons per row; fewer options than this share the row equally
  columns?: number
  // Hides the button text and shows the chosen option in the field label instead
  iconOnly?: boolean
  // Leaves out the visible field label, for rows that explain themselves
  hideLabel?: boolean
  className?: string
  onChange: (value: T) => void
}

// A row of icon buttons where exactly one is chosen. Used in place of a
// dropdown when there are few enough options to show at once.
export default function IconChoice<T extends string>({
  label,
  value,
  options,
  columns = options.length,
  iconOnly = false,
  hideLabel = false,
  className = '',
  onChange,
}: IconChoiceProps<T>) {
  const selected = options.find((option) => option.value === value)

  return (
    <div className={`icon-choice ${className}`.trim()}>
      {!hideLabel && (
        <div className="icon-choice-label" aria-hidden="true">
          {label}
          {iconOnly && selected && <span>{selected.label}</span>}
        </div>
      )}
      <div
        className="icon-choice-row"
        role="group"
        aria-label={label}
        style={{
          gridTemplateColumns: `repeat(${Math.min(columns, options.length)}, minmax(0, 1fr))`,
        }}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="icon-choice-button"
            aria-pressed={option.value === value}
            aria-label={iconOnly ? option.label : undefined}
            title={iconOnly ? option.label : undefined}
            onClick={() => onChange(option.value)}
          >
            <ChoiceIcon name={option.icon} />
            {!iconOnly && <span>{option.label}</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
