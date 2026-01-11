import { UserContext } from "./UserContext";

export function UserProvider({ children }) {
  const user = {
    name: "Parimal Maity",
    email: "parimal@example.com"
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}
