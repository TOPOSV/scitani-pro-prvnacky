import React from "react"

export default function Leaderboard({ users, currentUser, onResetUser, onLogout }) {
  // users: { username: score }
  const rows = Object.entries(users).sort((a, b) => b[1] - a[1])

  return (
    <section className="leaderboard">
      <h3>Žebříček</h3>
      {rows.length === 0 ? (
        <div className="empty">Žádní hráči ještě.</div>
      ) : (
        <ol className="board-list">
          {rows.map(([name, score]) => (
            <li key={name} className={name === currentUser ? "me" : ""}>
              <span className="player">{name}</span>
              <span className="score">{score}</span>
              {name === currentUser && (
                <button className="btn small" onClick={() => onResetUser(name)}>Reset skóre</button>
              )}
            </li>
          ))}
        </ol>
      )}
      <div className="leaderboard-actions">
        <button className="btn small" onClick={() => { onLogout() }}>Odhlásit</button>
      </div>
    </section>
  )
}