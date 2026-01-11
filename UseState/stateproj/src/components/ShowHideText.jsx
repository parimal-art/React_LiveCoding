import { useState } from "react";

function ShowHideText() {
  const [show, setShow] = useState(false);

  const handleToggle = () => {
    setShow(!show);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <button onClick={handleToggle}>
        {show ? "Hide Text" : "Show Text"}
      </button>

      {show && (
        <p style={{ marginTop: "20px" }}>
          This is a sample paragraph. You can hide or show me by clicking the button!
        </p>
      )}
    </div>
  );
}

export default ShowHideText;
