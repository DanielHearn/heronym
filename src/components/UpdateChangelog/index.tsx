import { useEffect, useState } from 'react'
import './UpdateChangelog.less'

const releases = [
  {
    date: 'January 2, 2027',
    heading: 'New pirate crew',
    changes: [
      'Added Basque and Maghrebi origins to the Pirate theme, with matching place names.',
      'Added Gunner and Cook roles to the Pirate theme, each with its own titles.',
      'Generate a portrait for any character and download it. Each visitor gets five a day.',
      'AI writing now has a daily limit per visitor, so everyone gets a share.',
    ],
  },
  {
    date: 'January 1, 2027',
    heading: 'Backstory meets hook',
    changes: [
      'Backstory and character hook are now one section, written together so the details agree.',
      'Edit a backstory by typing, and regenerate it without changing the hook, motivation, flaw, or secret.',
      'A message now says when the day\'s free AI generations are used up, and when they reset.',
      'Fixed place descriptions disappearing when you reach the per-minute limit.',
    ],
  },
  {
    date: 'December 31, 2026',
    heading: 'Cleaner look',
    changes: [
      'Removed the red markers beside headings, and simplified the pin buttons, checkboxes, and complexity slider.',
      'The round Generate seal is now a full-width Generate name button under the name.',
      'Headings and buttons use a plainer, easier-to-read typeface, and generated names are larger.',
      'Settings and character sections sit directly on the page instead of in separate boxes.',
      'The complexity slider is labelled Low, Medium, and High instead of 1, 2, and 3.',
      'Fixed long names pushing the buttons down the page. They now shrink to fit.',
      'Locked name parts always show the race and class they came from.',
      'Generate names for buildings, towns, cities, and countries from the new Place tab.',
      'Write an AI description for any place, with the same tones as backstories.',
      'Choose theme and gender with icon buttons, and switch name parts on and off with a tap.',
      'History keeps your last 30 names instead of 8, with an icon showing what each one is.',
      'Added a Western theme with frontier names for settlers, ranchers, miners, and drifters.',
      'Added a Pirate theme with seafaring names for captains, navigators, and surgeons.',
    ],
  },
  {
    date: 'December 29, 2026',
    heading: 'Side menus',
    changes: [
      'Settings slides in from the side on mobile, and history and pinned names open from side menus on every screen size.',
      'History and pinned entries show race and class on a second line.',
      'Backstory, character hook, and family tree sections now share the same headings, buttons, and spacing.',
      'The character hook section can be hidden and shown, like the backstory and family tree.',
      'The hide and show buttons on character sections are now up and down arrows.',
      'The family tree can be opened full screen, and closes with the Escape key.',
      'The family tree panel now has the same padding as the other sections on small screens.',
      'The What\'s new button moved to the bottom of the settings menu.',
      'The Built by credit appears at the bottom of the settings menu on mobile.',
    ],
  },
  {
    date: 'November 4, 2026',
    heading: 'Character tools expand',
    changes: [
      'Fixed character hook titles.',
      'Made the backstory API more reliable when handling high-demand JSON requests.',
      'Added more surname options to the name generator.',
    ],
  },
  {
    date: 'November 3, 2026',
    heading: 'Heronym arrives',
    changes: [
      'Added character hooks, plus browser saving for backstories, hooks, and family trees.',
      'Added the Priest calling and expanded name data.',
      'Kept character hooks tied to their original character context when generating new names.',
    ],
  },
  {
    date: 'September–October 2026',
    heading: 'Initial testing',
    changes: [
      'Introduced fantasy, medieval, and sci-fi themes, with gender options and searchable selectors.',
      'Added family trees, editable relationships, and PNG export.',
      'Added lockable name parts, JSON export, and a recent-name history.',
      'Added AI-generated backstories with tone controls and clearer rate-limit feedback.',
      'Improved mobile layouts and made pinned names loadable.',
    ],
  },
]

export default function UpdateChangelog() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <>
      <button
        type="button"
        className="changelog-trigger"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        What&apos;s new
      </button>

      {open && (
        <div className="changelog-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <section
            className="changelog-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="changelog-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="changelog-heading">
              <div>
                <h2 id="changelog-title">What&apos;s new</h2>
              </div>
              <button
                type="button"
                className="changelog-close"
                aria-label="Close update changelog"
                onClick={() => setOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className="changelog-list">
              {releases.map((release) => (
                <article className="changelog-release" key={release.version}>
                  <header>
                    {release.version && (
                      <span className="changelog-version">v{release.version}</span>
                    )}
                    <time>{release.date}</time>
                  </header>
                  <h3>{release.heading}</h3>
                  <ul>
                    {release.changes.map((change) => (
                      <li key={change}>{change}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  )
}
