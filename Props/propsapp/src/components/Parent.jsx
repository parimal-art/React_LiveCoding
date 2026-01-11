import Child from "./Child";

function Parent(props) {
  return (
    <div style={{ border: "2px solid blue", padding: "10px", margin: "10px" }}>
      <h2>Parent Component</h2>

      <Child 
        userName={props.userName}
        age={props.age}
        email={props.email}
      />
    </div>
  );
}

export default Parent;
