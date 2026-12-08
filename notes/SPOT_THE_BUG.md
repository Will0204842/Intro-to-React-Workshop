# Audience Bug Hunt (no laptops needed)

Project one snippet at a time. Ask "What is wrong?" and give everyone 10 seconds to think. Do not break the live app unless you want to show the fix in real time.

## Bug #1 — The click handler runs immediately

**Buggy**:
```jsx
<button onClick={onToggle(clue.id)}>Solve</button>
```

**Correct**:
```jsx
<button onClick={() => onToggle(clue.id)}>Solve</button>
```

**Why:** React needs a function to call *later* on click. The first version calls the function during render. This may cause repeated renders if it updates state.

## Bug #2 — Updating an array without React state

**Buggy**:
```jsx
clues.push({ id: 'new', title: 'Key found', solved: false });
```

**Correct**:
```jsx
setClues((previous) => [
  ...previous,
  { id: crypto.randomUUID(), title: 'Key found', solved: false },
]);
```

**Why:** React state updates should create a new array and call the setter. Mutation alone does not notify React to update.

## Optional Bug #3 — Unexpected form reload

**Buggy**:
```jsx
function handleAdd(event) {
  // event.preventDefault() is missing
  // ...
}
```

**Correct:** Call `event.preventDefault()` at the top of the submit handler so the browser doesn't navigate or reload.

## Final audience check

"Which bug belongs to **events**, and which belongs to **state**?" Answer: bug #1 events; bug #2 state.
