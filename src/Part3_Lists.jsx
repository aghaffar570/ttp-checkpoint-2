// ============================================================
// PART 3 — Rendering Lists
//
// How to verify your work:
//   Make sure "npm run dev" is still running.
//   Save this file and check the "Part 3 — Rendering Lists" section in the browser.
//   You should see list items appear on the page as you complete each task.
//
// Instructions:
//   - Complete the tasks in order
//   - For EXPLAIN tasks, write your answer as a comment below the prompt
// ============================================================


// ------------------------------------------------------------
// SECTION A — Rendering a List from an Array
//
// Why we learn this:
//   Real data comes in arrays. Instead of writing out each item by hand,
//   React lets you map over an array and return JSX for each item.
//   This is how every feed, search result, and card grid is built.
// ------------------------------------------------------------

// The following array is provided. Do not change it.
const players = [
  { id: 1, name: "LeBron",  score: 42 },
  { id: 2, name: "Curry",   score: 31 },
  { id: 3, name: "Messi",   score: 55 },
  { id: 4, name: "Serena",  score: 18 },
  { id: 5, name: "Brady",   score: 67 },
]

function SectionA() {
  // A1.
  // Use .map() to render each player as a <li> inside the <ul> below.
  // Each item should display the player's name and score.
  // Each <li> needs a 'key' prop — use the player's id.
  //
  // Why: React requires a unique key on each item in a mapped list so it
  //      can track which items changed, were added, or were removed.

  // A2.
  // Add a second list below that shows only players with a score above 30.
  // Use .filter() on the array first, then .map() the result.
  // Add an <h3> above it that says "Score above 30".
  //
  // EXPLAIN: Why does React require a key prop on each list item?
  //          What happens if two items share the same key?
  //
  //          answer: React uses the key prop to tell items in a list apart
  //          from one render to the next. When the list changes — an item
  //          is added, removed, or reordered — React compares the old keys
  //          to the new keys to figure out exactly which items changed,
  //          instead of re-rendering the entire list from scratch. If two
  //          items share the same key, React cannot reliably tell them
  //          apart, which can cause the wrong item to update, disappear, or
  //          show stale data on the screen.

  const highScorers = players.filter(player => player.score > 30)

  return (
    <div>
      <h2>Section A — Rendering a List</h2>
      <h3>All Players</h3>
      <ul>
        {/* A1: map players here: */}
        {/* check how you are returning in the callback fn used in .map() */}
        {/* 
        option1: fn with curly brackets 
          {players.map(player => { 
          return <li key={player.id}>
            {player.name} — {player.score}
          </li>
        })} */}

        {players.map(player => ( // implicit
          <li key={player.id}>
            {player.name} — {player.score}
          </li>
        ))}
      </ul>

      {/* A2: filtered list goes here: */}
      <h3>Score above 30</h3>
      <ul>
        {highScorers.map(player => (
          <li key={player.id}>{player.name} — {player.score}</li>
        ))}
      </ul>
    </div>
  )
}


// ------------------------------------------------------------
// SECTION B — Lists and Components
//
// Why we learn this:
//   Mapping to plain <li> tags works, but in real apps each item
//   is usually its own component. Combining .map() with a component
//   is one of the most common patterns in React.
// ------------------------------------------------------------

// B1.
// Create a component called PlayerRow.
// It should accept props and display a player's name and score inside a <div>.
//
// Write PlayerRow here:

function PlayerRow(props) {
  return (
    <div>
      {props.name} — {props.score}
    </div>
  )
}

function SectionB() {
  // B2.
  // Use .map() to render a PlayerRow for each player in the array.
  // Pass the player's name and score as props to each one.
  // Each PlayerRow still needs a key — put it on the PlayerRow itself.
  //
  // Notice how this is cleaner than writing out each player by hand,
  // and reuses the same component structure for every item.
  //
  // EXPLAIN: What is the advantage of rendering a component inside .map()
  //          compared to mapping to a plain HTML element like <li>?
  //
  //          answer: Mapping to a component instead of a plain element
  //          means each item can have its own layout, styling, and even its
  //          own internal logic, all defined in one place. If we ever need
  //          to change how a single player is displayed, we only edit the
  //          PlayerRow component once and every item in the list updates
  //          automatically. A plain <li> can only ever be plain markup —
  //          it can't carry its own structure or behavior the way a
  //          component can.

  return (
    <div>
      <h2>Section B — Lists and Components</h2>
      {/* B2: map PlayerRow components here */}
      {players.map(player => (
        <PlayerRow key={player.id} name={player.name} score={player.score} />
      ))}
    </div>
  )
}


// ------------------------------------------------------------
// Do not edit below this line.
// ------------------------------------------------------------

function Part3() {
  return (
    <section>
      <h1>Part 3 — Rendering Lists</h1>
      <hr />
      <SectionA />
      <hr />
      <SectionB />
    </section>
  )
}

export default Part3
