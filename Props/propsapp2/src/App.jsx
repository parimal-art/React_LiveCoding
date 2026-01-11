import Parent from "./components/Parent";

function App() {
  const userName = "Parimal";
  const age = 22;
  const email = "parimal@example.com";

  return (
    <div>
      <h1>Props Drilling with Destructuring</h1>
      <Parent userName={userName} age={age} email={email} />
    </div>
  );
}

export default App;
