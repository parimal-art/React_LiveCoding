import { useState } from "react";

function PasswordInput() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center" }}>
      <label style={{ display: "block", marginBottom: "8px" }}>Password</label>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <input
          type={show ? "text" : "password"}
          placeholder="Enter password"
          style={{ padding: "8px", width: "200px" }}
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          style={{ marginLeft: "8px", padding: "8px" }}
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;
