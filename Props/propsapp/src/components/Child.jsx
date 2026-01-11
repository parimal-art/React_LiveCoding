import GrandChild from "./GrandChild";

function Child(props) {
  return (
    <div style={{ border: "2px solid green", padding: "10px", margin: "10px" }}>
      <h2>Child Component</h2>

      <GrandChild 
        userName={props.userName}
        age={props.age}
        email={props.email}
      />
    </div>
  );
}

export default Child;
