import Child from "./Child";

function Parent({ userName, age, email }) {
  return (
    <div style={{ border: "2px solid blue", padding: "10px", margin: "10px" }}>
      <h2>Parent Component</h2>

      <Child userName={userName} age={age} email={email} />
    </div>
  );
}

export default Parent;
