import { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

function Parent() {
  const [color, setColor] = useState("lightgray");

  return (
    <div style={{ border: "3px solid black", padding: "15px", margin: "10px" }}>
      <h2>Parent Component</h2>

      <ChildA setColor={setColor} />
      <ChildB color={color} />
    </div>
  );
}

export default Parent;
