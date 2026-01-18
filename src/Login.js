import { useState } from "react";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");

  const login = () => {
    if (!username.trim()) {
      alert("Please enter username");
      return;
    }

    localStorage.setItem("currentUser", username);

    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify({}));
    }

    if (!localStorage.getItem("votes")) {
      localStorage.setItem("votes", JSON.stringify({}));
    }

    setUser(username);
  };

  return (
    <div className="poll-box">
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}
