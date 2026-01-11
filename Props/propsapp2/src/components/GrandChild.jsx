function GrandChild({ userName, age, email }) {
  return (
    <div style={{ border: "2px solid red", padding: "10px", margin: "10px" }}>
      <h2>GrandChild Component</h2>

      <p>Name: {userName}</p>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default GrandChild;
