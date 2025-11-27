import React from "react"

export default function Leaderboard({ teams = {}, currentTeam, onResetUser, onDeleteTeam }) {
  if (!currentTeam) {
    // show simple overview of teams and totals
    const summary = Object.entries(teams).map(([name, t]) => {
      const total = t && t.members ? Object.values(t.members).reduce((a, b) => a + b, 0) : 0
      const count = t && t.members ? Object.keys(t.members).length : 0
      return { name, total, count }
    }).sort((a, b) => b.total - a.total)

    return (
      <div className="leaderboard">
        <h4>Žebříček týmů</h4>
        {summary.length === 0 ? <div className="placeholder-small">Žádné týmy</div> : (
          <ul className="board-list">
            {summary.map(s => (
              <li key={s.name}>
                <div className="player">{s.name}</div>
                <div className="score">{s.total} pts · {s.count} žáků</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  const team = teams[currentTeam] || { members: {} }
  const members = Object.entries(team.members || {}).map(([name, score]) => ({ name, score }))
  members.sort((a, b) => b.score - a.score)

  return (
    <div className="leaderboard">
      <h4>Žebříček — {currentTeam}</h4>
      {members.length === 0 ? <div className="placeholder-small">Žádní přihlášení žáci v tomto týmu</div> : (
        <ul className="board-list">
          {members.map((m) => (
            <li key={m.name} className={m.name ? (m.name === "me" ? "me" : "") : ""}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div className="player">{m.name}</div>
                <div style={{ color: "#888", fontSize: 13 }}>{/* optional meta */}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div className="score">{m.score}</div>
                <button className="btn small" onClick={() => onResetUser && onResetUser(m.name)}>Reset</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
        <button className="sub-btn" onClick={() => navigator.clipboard && navigator.clipboard.writeText(window.location.href)}>
          Sdílet odkaz
        </button>
        <button className="sub-btn" onClick={() => onDeleteTeam && onDeleteTeam(currentTeam)} style={{ background: "#ff7b7b" }}>
          Smazat tým
        </button>
      </div>
    </div>
  )
}