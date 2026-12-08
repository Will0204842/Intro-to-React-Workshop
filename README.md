# UGAHacks 12: Intro to React — Presenter-Led Clue Tracker

**No attendee laptops, accounts, Git clone, downloads, or QR scans required.** The speaker runs a single VS Code project while everyone watches, predicts outcomes, and helps debug the code.

## Quick start (speaker laptop only)

1. Extract this folder and open **`UGAHacks12_React_Presenter_Workshop`** in VS Code.
2. Open **Terminal → New Terminal**.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the **Local** link shown in the terminal (typically `http://localhost:5173`).
5. Place VS Code and browser side by side; zoom editor and browser to be readable on a projector.

> A recent, compatible Node.js version must be installed on the speaker's Mac. Vite 7 needs Node.js 20.19+ or 22.12+.

## Switch to a reliable checkpoint instantly

You can **code live** in `src/App.jsx` or jump to any tested stage with these commands in the project terminal:

```bash
npm run step -- 0   # static clues, props and JSX
npm run step -- 1   # React useState added
npm run step -- 2   # add clues with a controlled form
npm run step -- 3   # mark solved / unsolved
npm run step -- 4   # remove clues (completed app)
```

The command copies a checkpoint to `src/App.jsx`; **it overwrites live edits**, so use it intentionally. Vite's browser preview refreshes automatically. Each checkpoint is stored in `checkpoints/` for easy reference.

## Where to start

- **For the opening teaser:** `npm run step -- 4` (show finished app).
- **For live coding:** `npm run step -- 0` and build one feature at a time.
- **If typing takes too long:** skip forward using a checkpoint and explain the key lines.
- **Audience interaction:** Ask for predictions or votes before you run the next feature. See `notes/PRESENTER_SCRIPT.md`.
- **Debugging segment:** Use `notes/SPOT_THE_BUG.md`.

## File guide

- `src/App.jsx` — the live code that updates the browser.
- `src/App.css` — all app styling (do not spend live time editing CSS).
- `public/detective-mascot.png` — exact UGAHacks mascot graphic supplied by organizer.
- `checkpoints/` — five runnable milestones of `App.jsx`.
- `scripts/use-step.mjs` — checkpoint switcher.
- `notes/PRESENTER_SCRIPT.md` — timed presenter cues for a device-optional audience.
- `notes/SPOT_THE_BUG.md` — short audience debugging prompts and solutions.
- `notes/BEFORE_YOU_PRESENT.md` — readiness checks and contingency plan.

## Credits and sources

Only UGAHacks 12 graphics supplied by the organizer are used (no generated illustrations). Colors follow the supplied UGAHacks 12 palette. The CSS requests Drunken Hour and Courier Prime as fonts but ships **no font files** and falls back gracefully if those fonts are not installed.

React: https://react.dev/learn · Vite: https://vite.dev/guide/
