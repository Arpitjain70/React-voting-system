import { OPTIONS } from "./config";

export default function Poll({ user }) {
  const users = JSON.parse(localStorage.getItem("users")) || {};
  const hasVoted = users[user];

  const vote = (option) => {
    if (hasVoted) {
      alert("You have already voted!");
      return;
    }

    let votes = JSON.parse(localStorage.getItem("votes")) || {};
    OPTIONS.forEach(o => {
      if (!(o in votes)) votes[o] = 0;
    });

    votes[option]++;
    localStorage.setItem("votes", JSON.stringify(votes));

    users[user] = option;
    localStorage.setItem("users", JSON.stringify(users));

    alert("Vote submitted!");
    window.location.reload();
  };

  return (
    <div className="poll-box">
      <h2>Vote (One time only)</h2>

      {!hasVoted &&
        OPTIONS.map(o => (
          <button key={o} onClick={() => vote(o)}>
            Vote {o}
          </button>
        ))}

      {hasVoted && <p>You voted for: <b>{users[user]}</b></p>}
    </div>
  );
}
