// Bold up or down arrow for the section Hide/Show buttons. Drawn as an SVG so the
// stroke is thick and looks the same in every font.
export default function SectionArrow({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg
      className="section-arrow"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={
          direction === 'up'
            ? 'M6 1 L11.5 6.5 L9 9 L6 6 L3 9 L0.5 6.5 Z'
            : 'M6 11 L0.5 5.5 L3 3 L6 6 L9 3 L11.5 5.5 Z'
        }
        fill="currentColor"
      />
    </svg>
  )
}
