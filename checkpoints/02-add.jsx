import { useState } from 'react';
import './App.css';

// STEP 1: Start by rendering a static list of clues.
// Later we'll make this list change using React state.
const initialClues = [
  { id: '1', title: 'Paw print by the door', solved: false },
  { id: '2', title: 'Red ticket near the stairs', solved: false },
  { id: '3', title: 'Lost notebook in the library', solved: false },
];

// COMPONENT + PROPS: A reusable card receives one clue from App.
function ClueCard({ clue }) {
  return (
    <li className="clue-card">
      <span className="status-dot" aria-hidden="true">?</span>
      <span className="clue-name">{clue.title}</span>
    </li>
  );
}

export default function App() {
  const [clues, setClues] = useState(initialClues);
  const [draft, setDraft] = useState('');

  function handleAdd(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;

    setClues((previous) => [
      ...previous,
      { id: crypto.randomUUID(), title, solved: false },
    ]);
    setDraft('');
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
          <p className="help">Add your own leads. Next: mark them solved!</p>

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

          <ul className="clue-list">
            {clues.map((clue) => (
              <ClueCard key={clue.id} clue={clue} />
            ))}
          </ul>
        </section>

        <footer className="footer">INVESTIGATE • BUILD • LEARN REACT</footer>
      </main>
    </div>
  );
}
