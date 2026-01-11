function ChildA({ setColor }) {
  return (
    <div style={{ border: "3px solid blue", padding: "10px", margin: "10px" }}>
      <h3>Child A</h3>

      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")}>Green</button>
      <button onClick={() => setColor("yellow")}>Yellow</button>
    </div>
  );
}

export default ChildA;
