import GrandChild from "./GrandChild";

function Child({ userName, age, email }) {
  return (
    <div style={{ border: "2px solid green", padding: "10px", margin: "10px" }}>
      <h2>Child Component</h2>

      <GrandChild userName={userName} age={age} email={email} />
    </div>
  );
}

export default Child;
