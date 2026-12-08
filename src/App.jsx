import { useState } from 'react';
import './App.css';

// These are our starting clues. Each clue is a JavaScript object.
const initialClues = [
  { id: '1', title: 'Paw print by the door', solved: false },
  { id: '2', title: 'Red ticket near the stairs', solved: false },
  { id: '3', title: 'Lost notebook in the library', solved: false },
];

// COMPONENT + PROPS: Pass data and functions from App to a reusable card.
function ClueCard({ clue, onToggle, onRemove }) {
  return (
    <li className={`clue-card ${clue.solved ? 'solved' : ''}`}>
      <button
        type="button"
        className="solve-btn"
        onClick={() => onToggle(clue.id)}
        aria-label={`${clue.solved ? 'Mark unsolved' : 'Mark solved'}: ${clue.title}`}
      >
        {clue.solved ? '✓' : '?'}
      </button>
      <span className="clue-name">{clue.title}</span>
      <button
        type="button"
        className="remove-btn"
        onClick={() => onRemove(clue.id)}
        aria-label={`Remove ${clue.title}`}
      >
        ×
      </button>
    </li>
  );
}

export default function App() {
  // STATE: React remembers these values and redraws when they change.
  const [clues, setClues] = useState(initialClues);
  const [draft, setDraft] = useState('');

  // EVENT: Called when the add-clue form is submitted.
  function handleAdd(event) {
    event.preventDefault(); // Don't reload the page.
    const title = draft.trim();
    if (!title) return;

    setClues((previous) => [
      ...previous,
      { id: crypto.randomUUID(), title, solved: false },
    ]);
    setDraft('');
  }

  // STATE UPDATE: map() creates a new array and flips just one clue.
  function toggleClue(id) {
    setClues((previous) =>
      previous.map((clue) =>
        clue.id === id ? { ...clue, solved: !clue.solved } : clue
      )
    );
  }

  // STATE UPDATE: filter() keeps every clue except the one to remove.
  function removeClue(id) {
    setClues((previous) => previous.filter((clue) => clue.id !== id));
  }

  return (
    <div className="site">
      <main className="board">
        <header className="banner">
          <div className="banner-copy">
            <p className="kicker">UGAHacks 12 / Case File 012</p>
            <h1>Clue Tracker</h1>
            <p className="subtitle">Every mystery starts with a lead.</p>
          </div>
          <img className="mascot" src="/detective-mascot.png" alt="UGAHacks 12 detective mascot" />
        </header>

        <section className="content">
          <span className="case-label">EVIDENCE BOARD</span>
          <h2 className="section-title">Open the case</h2>
          <p className="help">Record your leads. Click ? to mark a clue solved, or × to remove it.</p>

          {/* EVENTS: onChange tracks typing; onSubmit adds a clue. */}
          <form className="clue-form" onSubmit={handleAdd}>
            <label htmlFor="new-clue" className="sr-only">New clue</label>
            <input
              id="new-clue"
              className="clue-input"
              placeholder="Enter a new clue..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button className="add-btn" type="submit">+ Add clue</button>
          </form>

          {/* LISTS + KEYS: Render one card per clue. */}
          {clues.length === 0 ? (
            <p className="empty-state">No clues yet. Add your first lead!</p>
          ) : (
            <ul className="clue-list">
              {clues.map((clue) => (
                <ClueCard
                  key={clue.id}
                  clue={clue}
                  onToggle={toggleClue}
                  onRemove={removeClue}
                />
              ))}
            </ul>
          )}
        </section>

        <footer className="footer">INVESTIGATE • BUILD • LEARN REACT</footer>
      </main>
    </div>
  );
}
