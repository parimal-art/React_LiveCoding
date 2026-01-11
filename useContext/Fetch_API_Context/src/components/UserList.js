import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UserList() {
  const { users, loading } = useContext(UserContext);

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2>User List</h2>
      {users.map((u) => (
        <div key={u.id} style={{ marginTop: 10 }}>
          {u.name}
        </div>
      ))}
    </div>
  );
}

export default UserList;
