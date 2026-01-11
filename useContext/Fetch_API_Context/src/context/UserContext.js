// Step 1: Create Context + Provider that fetches API

import { createContext, useState, useEffect } from "react";
// import UserCount from "../components/UserCount";
// import UserList from "../components/UserList";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch data from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <UserContext.Provider value={{ users, loading }}>
        {/* <UserList />
        <UserCount />  we can also write without children*/ }
      {children}
    </UserContext.Provider>
  );
}
