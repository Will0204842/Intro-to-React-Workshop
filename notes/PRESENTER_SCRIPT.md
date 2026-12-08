# Live React Workshop — Presenter Script (50 minutes)

The audience does **not** need a device. Put VS Code next to the running browser preview. Use `src/App.jsx` for coding and `npm run step -- N` as a safety net. **Do not require downloads or a GitHub account.**

| Time | Segment | Audience participation |
|---|---|---|
| 0–5 | What React is / why use it | Ask for examples of interactive websites they use |
| 5–15 | JSX, components, props, state, events | Ask which lines look like HTML and which look like JavaScript |
| 15–20 | Show finished Clue Tracker | Ask what should happen when a clue is marked solved |
| 20–40 | Guided live coding, stages 0 → 4 | Predictions before each feature |
| 40–45 | Spot the bug | Show 2 short errors; let audience propose fixes |
| 45–50 | Recap and Q&A | Ask which React concept made the list update |

## Opening line
"Today you don't need a laptop, an account, or anything installed. I have the code open here, and you'll help me decide what happens next. We'll watch a small website turn into an interactive React app."

## 15:00 — Demonstrate completed app

1. In terminal: `npm run step -- 4`.
2. Add `Mysterious USB drive`, click `?` to mark it solved, click again to undo, and remove it with ×.
3. Ask: "Which change should we build first: adding new clues or marking existing clues as solved?" Explain why you start with state.
4. Reset to starter with `npm run step -- 0`.

## 20:00 — Stage 0, static JSX / components / props (3 minutes)

Point out `App`, `ClueCard`, `{clue.title}`, `clues.map(...)` and `key={clue.id}`. Explain that you can reuse the same component for each piece of evidence. Ask: "If I edit the initial array, will the page update?" (The dev server updates the page after the *code file* is saved, but changing a plain runtime array would not trigger a React re-render.)

## 23:00 — Stage 1, useState (3 minutes)

Add `import {useState} from 'react'`, change to `const [clues, setClues] = useState(initialClues);`, and add `const [draft, setDraft] = useState('');`. Or run `npm run step -- 1`.

Ask: "Which variable holds the current list, and which function tells React it changed?" (`clues`, `setClues`).

## 26:00 — Stage 2, input + Add (6 minutes)

Describe the controlled input's `value={draft}` and `onChange`, the `onSubmit` handler, `event.preventDefault()`, and the new immutable array: `setClues(prev => [...prev, newClue])`. Use the full working code in `checkpoints/02-add.jsx` to jump if needed.

Ask: "What will happen if I click Add twice?" (Two clues with the same title, but unique ids.) Type `Mysterious USB drive` and add it. Verify the new clue appears.

## 32:00 — Stage 3, mark solved (4 minutes)

Explain callback props `onToggle={toggleClue}` and `onClick={() => onToggle(clue.id)}`. `map()` builds a new array with only the matching clue changed. Switch via `npm run step -- 3` as needed.

Ask: "Will clicking this button change one clue or all clues? Why?" (One clue because the ids are compared.)

## 36:00 — Stage 4, delete (4 minutes)

Explain `filter()` as "keep everyone except this id". Run `npm run step -- 4` or code live. Ask: "Does filter() modify the original array or return a new array?" (New array.) Click × and show the new list.

## 40:00 — Debugging (5 minutes)

Open `notes/SPOT_THE_BUG.md`. Put just one example at a time on the projector. Give 10 seconds to think, then ask for an answer before showing the correction. Keep `App.jsx` in a known-good state if time is short.

## 45:00 — Recap and Q&A

Quiz orally: "Components are reusable building blocks; props pass data; state remembers changing data; events respond to clicks and typing." Invite questions. Show optional resources in slides and say a project link can be shared later rather than making anyone obtain it during the workshop.
