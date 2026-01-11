function GrandChild(props) {
  return (
    <div style={{ border: "2px solid red", padding: "10px", margin: "10px" }}>
      <h2>GrandChild Component</h2>

      <p>Name: {props.userName}</p>
      <p>Age: {props.age}</p>
      <p>Email: {props.email}</p>
    </div>
  );
}

export default GrandChild;
