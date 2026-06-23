// ============================================================
// PART 2 — Props
//
// How to verify your work:
//   Make sure "npm run dev" is still running.
//   Save this file and look at the "Part 2 — Props" section in the browser.
//   Each task produces visible output — check the page as you go.
//
// Instructions:
//   - Complete the tasks in order
//   - For EXPLAIN tasks, write your answer as a comment below the prompt
// ============================================================


// ------------------------------------------------------------
// SECTION A — Passing and Receiving Props
//
// Why we learn this:
//   Props are how you pass data INTO a component from the outside.
//   They work like arguments to a function — the same component can
//   be reused with different data by passing different props each time.
//   Without props, every component would always look exactly the same.
// ------------------------------------------------------------

// The StudentBadge component below is hardcoded — it always shows the same text.
// we will update this soon.

function StudentBadge(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p>Grade: {props.grade}</p>
    </div>
  )
}

// A3.
// Create a new component called TeacherCard from scratch.
// It should accept props and display a teacher's name and the subject they teach.

function TeacherCard(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p>Teaches: {props.subject}</p>
    </div>
  )
}

function SectionA() {
  // A1.
  // Render StudentBadge three times in the return statement below.
  // Notice what happens — every badge looks exactly the same no matter how many you add.
  // This is the problem props solve.

  // A2.
  // Now go back and update the StudentBadge component so it accepts props
  // and displays the name and grade dynamically instead of hardcoded text.
  // Remember: every component receives a single object, conventionally named props.

  // Then pass a different name and grade to each of your three StudentBadge components.
  // Each one should now show different data.
  //
  // Hint: think about what a function needs in order to receive values from the outside.
  // Hint2: think about how properties are added and accessed on objects.

  // A3.
  // Render TeacherCard once below your badges with real values passed in.
  //
  // This shows that props work the same way on any component you build.
  //
  // EXPLAIN: What are props?
  //          Can you change a prop's value inside the component that receives it?
  //          Why or why not?
  //
  //          answer: Props are how a parent component passes data down into
  //          a child component, the same way arguments are passed into a
  //          regular function. The component reads them off a single object
  //          called props (e.g. props.name). You cannot change a prop's
  //          value inside the component that receives it — props are
  //          read-only. They belong to the parent, and React expects data to
  //          flow in one direction (top to bottom). If a child could reach
  //          up and rewrite the parent's data directly, it would become
  //          very hard to track where a value actually changed.

  return (
    <div>
      <h2>Section A — Props</h2>
      <StudentBadge name="Maria" grade={9} />
      {/* A1 + A2: Render two more StudentBadge components here */}
      <StudentBadge name="Jordan" grade={10} />
      <StudentBadge name="Priya" grade={11} />

      {/* A3: Render your TeacherCard here */}
      <TeacherCard name="Mr. Brown" subject="Web Development" />
    </div>
  )
}


// ------------------------------------------------------------
// SECTION B — Props with Different Data Types
//
// Why we learn this:
//   Props are not limited to strings. You can pass numbers, booleans,
//   and other types too. The component decides what to do with each value.
// ------------------------------------------------------------

// B1.
// Create a component called PlayerCard.
// It should accept props and display a player's name, score, and active status.
//   - name is a string
//   - score is a number
//   - isActive is a boolean
//
// If isActive is true, display the text "Active".
// If isActive is false, display the text "Inactive".

// Hint: declare a variable above the return, set its value using an if/else,
//       then embed that variable in your JSX.
//
// Write PlayerCard here:

function PlayerCard(props) {
  // ternary:
  // let statusText = props.isActive ? 'Active' : 'Inactive'

  let statusText

  if (props.isActive) {
    statusText = "Active"
  } else {
    statusText = "Inactive"
  }

  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Score: {props.score}</p>
      <p>Status: {statusText}</p>
    </div>
  )
}

function SectionB() {
  // B2.
  // Render three PlayerCard components with different values.
  // At least one should have isActive as true and one as false.
  // You should see the correct status text on each card.

  return (
    <div>
      <h2>Section B — Props with Different Types</h2>
      {/* Render your PlayerCard components here */}
      <PlayerCard name="LeBron" score={42} isActive={true} />
      <PlayerCard name="Curry" score={31} isActive={false} />
      <PlayerCard name="Messi" score={55} isActive={true} />
    </div>
  )
}


// ------------------------------------------------------------
// Do not edit below this line.
// ------------------------------------------------------------

function Part2() {
  return (
    <section>
      <h1>Part 2 — Props</h1>
      <hr />
      <SectionA />
      <hr />
      <SectionB />
    </section>
  )
}

export default Part2
