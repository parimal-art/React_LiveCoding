// Step 2: Wrap your App with UserProvider

import { UserProvider } from "./context/UserContext";
import UserList from "./components/UserList";
import UserCount from "./components/UserCount";

function App() {
  return (
    <UserProvider>
      <div style={{ padding: 30 }}>
        <h1>useContext + API in Multiple Components</h1>

        <UserCount />
        <hr />
        <UserList />
      </div>
    </UserProvider>
  );
}

export default App;

