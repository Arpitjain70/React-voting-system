import { useState } from "react";
import Login from "./Login";
import Poll from "./Poll";
import Results from "./Results";
import Admin from "./Admin";

function App() {
  const [user, setUser] = useState(localStorage.getItem("currentUser"));

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  // Login page
  if (!user) return <Login setUser={setUser} />;

  // Admin view
  if (user === "admin") {
    return (
      <div className="app">
        <h1>👨‍💼 Admin Panel</h1>
        <button className="logout" onClick={logout}>Logout</button>
        <Results />
        <Admin />
      </div>
    );
  }

  // Normal user view
  return (
    <div className="app">
      <h1>🗳️ Voting System</h1>
      <button className="logout" onClick={logout}>Logout</button>
      <Poll user={user} />
    </div>
  );
}

export default App;
