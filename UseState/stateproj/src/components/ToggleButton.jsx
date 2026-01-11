import { useState } from "react";

function ToggleButton() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>{isOn ? "ON" : "OFF"}</h1>

      <button onClick={handleToggle}>
        Toggle
      </button>
    </div>
  );
}

export default ToggleButton;
