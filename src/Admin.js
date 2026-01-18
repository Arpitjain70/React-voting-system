import { OPTIONS } from "./config";

export default function Admin() {
  const users = JSON.parse(localStorage.getItem("users")) || {};
  const votes = JSON.parse(localStorage.getItem("votes")) || {};

  return (
    <div className="poll-box">
      <h2>Admin Dashboard</h2>

      <h3>User Votes</h3>
      <ul>
        {Object.keys(users).length === 0 && <li>No votes yet</li>}
        {Object.keys(users).map(u => (
          <li key={u}>{u} → {users[u]}</li>
        ))}
      </ul>

      <h3>Total Votes</h3>
      <ul>
        {OPTIONS.map(o => (
          <li key={o}>{o} : {votes[o] || 0}</li>
        ))}
      </ul>
    </div>
  );
}
