import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function GrandChild() {
  const user = useContext(UserContext);  //Consume Context

  return (
    <div style={{ border: "2px solid green", marginTop: "10px", padding: "15px" }}>
      <h3>GrandChild Component</h3>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}

export default GrandChild;
