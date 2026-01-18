import { OPTIONS } from "./config";

export default function Results() {
  const votes = JSON.parse(localStorage.getItem("votes")) || {};

  const filteredVotes = {};
  OPTIONS.forEach(o => {
    filteredVotes[o] = votes[o] || 0;
  });

  const total = Object.values(filteredVotes).reduce((a, b) => a + b, 0);

  return (
    <div className="poll-box">
      <h2>Results</h2>

      {OPTIONS.map(o => {
        const count = filteredVotes[o];
        const percent = total ? ((count / total) * 100).toFixed(1) : 0;

        return (
          <div key={o} className="result-item">
            <strong>{o} - {count} votes</strong>
            <div className="progress">
              <div className="progress-bar" style={{ width: `${percent}%` }}>
                {percent}%
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
