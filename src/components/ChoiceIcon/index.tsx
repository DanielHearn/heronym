const PATHS = {
  character: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0',
  place: 'm3 6 6-2.5 6 2.5 6-2.5V18l-6 2.5L9 18l-6 2.5V6Zm6-2.5V18m6-12v14.5',
  building: 'm3 11 9-7 9 7M6 9v11h12V9m-8 11v-6h4v6',
  town: 'M2 20h20M4 20v-7l4-4 4 4v7M7 20v-4h2v4m3-9 4-5 4 5v9m-4-6v2',
  city: 'M4 20V9h3v3h3V9h4v3h3V9h3v11H4Zm6 0v-3a2 2 0 0 1 4 0v3M12 9V3l4 1.5L12 6',
  country: 'M5 21V3m0 1c5-2.5 9 2.5 14 0v10c-5 2.5-9-2.5-14 0',
  wand: 'm4 20 9-9m4-8v5m-2.5-2.5h5M19 12v4m-2-2h4M8 4v4M6 6h4',
  rocket:
    'M12 3c3.2 2.2 4.5 5.4 4 10l-1.5 3h-5L8 13c-.5-4.6.8-7.8 4-10Zm-4 9-3 3v4l4-3m7-4 3 3v4l-4-3M12 8v2m0 9v2',
  shield: 'm12 3 8 2.5V11c0 5-3.5 8-8 10-4.5-2-8-5-8-10V5.5L12 3Zm0 0v18M4 11h16',
  book: 'M12 6c-2.5-2-5.5-2-9-1.5V19c3.5-.5 6.5-.5 9 1.5 2.5-2 5.5-2 9-1.5V4.5C17.5 4 14.5 4 12 6Zm0 0v14.5',
  any: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm3.5 4.5h.01m6.99 0h.01M12 12h.01M8.5 15.5h.01m6.99 0h.01',
  masculine: 'M10 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm4.2-10.2L20 4m-5 0h5v5',
  feminine: 'M12 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm0 0v8m-3-4h6',
  neutral: 'M12 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm0 0v8',
} as const

export type ChoiceIconName = keyof typeof PATHS

export default function ChoiceIcon({ name }: { name: ChoiceIconName }) {
  return (
    <svg
      className="choice-icon"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      style={{ flexShrink: 0 }}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={PATHS[name]}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={name === 'any' ? 2 : 1.6}
      />
    </svg>
  )
}
