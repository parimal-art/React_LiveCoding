import GrandChild from "./GrandChild";

function Child() {
  return (
    <div style={{ border: "2px solid blue", marginTop: "10px", padding: "15px" }}>
      <h2>Child Component</h2>
      <GrandChild />
    </div>
  );
}

export default Child;
