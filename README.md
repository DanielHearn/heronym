# Heronym

A procedural RPG character name generator, built with React + Vite. Names are
assembled at generation time from theme-based syllable/compound fragments
rather than picked from fixed lists.

## Local development

```bash
npm install
npm run dev
```

This starts a local dev server (usually `http://localhost:5173`) with hot
reload.

## AI worker

Backstories, hooks, and place descriptions come from a Cloudflare Worker in
`api/`, which runs a [Workers AI](https://developers.cloudflare.com/workers-ai/)
model on the account it is deployed to. There is no API key to set.

```bash
cd api
npm install
npx wrangler login
npx wrangler deploy
```

Deploy the worker before the site when a change touches both. Workers AI has a
free daily allocation, which resets at midnight UTC. To try another model,
change `MODEL` in `api/index.js`.

### Abuse protection

- Theme, race and class must be ones the site offers, names are limited to name
  characters, and story text is stripped of control characters and capped
  (`api/guard.js`).
- Portrait prompts are built by the worker, with no typed text.
- Each IP address gets 15 requests a minute (3 for portraits), then 100 text
  generations and 5 portraits a day. All visitors share 60 portraits a day.
  Daily limits are in `api/quota.js`.
- The allowed-origin check only stops other websites. A script can fake it, so
  the limits above are the real protection.

## Changelog

Release history is available in [CHANGELOG.md](CHANGELOG.md). The in-app
“What’s new” dialog provides the same update overview.

## Adding a race or class

Add an entry to `RACES` or `CLASSES` in `src/data.js` following the shape of
an existing one — no other file needs to change; the dropdowns and generator
pick it up automatically via `RACE_KEYS` / `CLASS_KEYS`.
