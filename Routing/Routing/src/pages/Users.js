import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Parimal" },
  { id: 2, name: "Amit" },
  { id: 3, name: "Rohan" }
];

function Users() {
  return (
    <div>
      <h1>Users List</h1>

      {users.map((u) => (
        <div key={u.id}>
          <Link to={`/user/${u.id}`}>{u.name}</Link>
        </div>
      ))}
    </div>
  );
}

export default Users;
 