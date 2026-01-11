import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: 20, background: "#ddd" }}>
      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link> | 
      <Link to="/users">Users</Link> | 
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
}

export default Navbar;
