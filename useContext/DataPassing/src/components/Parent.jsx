import Child from "./Child";
import { UserProvider } from "../context/UserProvider";

function Parent() {
  return (
    <UserProvider>
      <div style={{ border: "2px solid black", padding: "20px" }}>
        <h1>Parent Component</h1>
        <Child />
      </div>
    </UserProvider>
  );
}

export default Parent;
