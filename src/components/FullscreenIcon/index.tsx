// Corner brackets for the full screen button. 'enter' spreads the corners outward,
// 'exit' pulls them inward. Drawn as an SVG so it looks the same in every font.
export default function FullscreenIcon({ mode }: { mode: 'enter' | 'exit' }) {
  return (
    <svg
      className="fullscreen-icon"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {mode === 'enter' ? (
        <path d="M1.5 5V1.5H5 M9 1.5H12.5V5 M12.5 9V12.5H9 M5 12.5H1.5V9" />
      ) : (
        <path d="M5 1.5V5H1.5 M9 1.5V5H12.5 M12.5 9H9V12.5 M1.5 9H5V12.5" />
      )}
    </svg>
  )
}
