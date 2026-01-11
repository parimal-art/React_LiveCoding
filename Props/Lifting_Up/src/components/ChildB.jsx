function ChildB({ color }) {
  return (
    <div
      style={{
        border: "3px solid orange",
        padding: "10px",
        margin: "10px",
        backgroundColor: color,
      }}
    >
      <h3>Child B</h3>
      <p>Selected Color: {color}</p>
    </div>
  );
}

export default ChildB;
