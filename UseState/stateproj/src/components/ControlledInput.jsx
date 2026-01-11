import { useState } from "react";

function ControlledInput() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h3>ControlledInput JSX Below</h3>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
      />

      <h2 style={{ marginTop: "20px" }}>
        You typed: {text}
      </h2>
    </div>
  );
}

export default ControlledInput;
