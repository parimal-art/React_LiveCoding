import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UserCount() {
  const { users, loading } = useContext(UserContext);

  return (
    <div>
      <h2>Total Users: {loading ? "Loading..." : users.length}</h2>
    </div>
  );
}

export default UserCount;
