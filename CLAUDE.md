# Heronym: notes for AI agents

## Changelog

Log every major change and every bug fix that users can notice. Skip internal-only work such as refactors, renames, tooling, or code cleanup that doesn't change what users see.

Update these in the same change:

1. `src/components/UpdateChangelog/index.tsx`: the `releases` array drives the in-app "What's new" dialog. Put any new release at the top, using `date` (for example `'December 29, 2026'`), a short `heading` (two to four words), and a `changes` list.

Same-day rule: if an entry for today's date already exists, add new bullets to that entry in both files. Don't create a second entry for the same date. Only start a new entry when the date is different from the newest one.

Keep the two in step. Both should describe the same changes.

### What to write

- Describe what a user will notice, in plain language. Say what they can now do, or what used to go wrong and now works.
- One short sentence per change, ideally under 20 words.
- Don't mention file names, component names, function names, state, or implementation details.
- Don't write "Improved" or "Updated" alone. Say what changed for the user.
- Group related changes into one bullet.

Good: "Loading a name from history closes the history menu."
Bad: "Added setOpenMenu(null) to the Ledger onSelect callback."

Good: "Fixed pinned names not saving after a refresh."
Bad: "Fixed localStorage write in the pin effect."

## Project layout

- `src/App.tsx`: main page state, including the side menus (`Menu` enum) and name generation.
- `src/App.less`: layout and styles for the page, drawers and menu buttons.
- `src/components/`: one folder per component, each with its own `.less` file where it needs one.
- `src/data/`: theme name data. Add a race or class by editing the `lineage` or `calling` entries here.
- `src/data/places.ts`: place name data, keyed by the same theme and lineage keys. A race without an entry falls back to its surname data.
- `src/entryKinds.ts`: what a name can belong to (character, building, town, city, country).
- `src/ai.ts`: requests to the AI worker, the tones, and the per-minute limit.
- `api/index.js`: the AI worker. It runs a Cloudflare Workers AI model through the `AI` binding. It is deployed separately from the site; deploy it first when a change needs both.
- `api/guard.js`: checks on everything sent to the worker. `api/quota.js`: daily limits.
- `src/portrait.ts`: resizes portraits to 512px and keeps them in IndexedDB.
- `src/components/UpdateChangelog/index.tsx`: see Changelog above.

## Checks

Before finishing a change, run:

```bash
npm run build
```

`npx tsc --noEmit` reports errors that were already there, in `src/generator.ts` and `src/components/UpdateChangelog/index.tsx` (the `version` property). Check that your changes add no new errors, and don't treat the existing ones as yours.
