import React, { useState } from "react"

export default function Login({
  teams = {},
  currentTeam,
  currentUser,
  onCreateTeam,
  onTeamLogin,
  onTeamLogout,
  onStudentLogin,
  onStudentLogout,
}) {
  // team form
  const [teamName, setTeamName] = useState("")
  const [teamPass, setTeamPass] = useState("")
  const [teamMsg, setTeamMsg] = useState("")

  // student form
  const [studentName, setStudentName] = useState("")
  const [studentMsg, setStudentMsg] = useState("")

  function tryCreateTeam(e) {
    e.preventDefault()
    const res = onCreateTeam(teamName, teamPass)
    if (!res.ok) setTeamMsg(res.message || "Chyba")
    else {
      setTeamMsg("Tým vytvořen a přihlášen.")
      setTeamName("")
      setTeamPass("")
    }
  }

  function tryTeamLogin(e) {
    e.preventDefault()
    const res = onTeamLogin(teamName, teamPass)
    if (!res.ok) setTeamMsg(res.message || "Chyba")
    else {
      setTeamMsg("Přihlášeno do týmu.")
      setTeamName("")
      setTeamPass("")
    }
  }

  function tryStudentLogin(e) {
    e.preventDefault()
    const res = onStudentLogin(studentName)
    if (!res.ok) setStudentMsg(res.message || "Chyba")
    else {
      setStudentMsg("Žák přihlášen.")
      setStudentName("")
    }
  }

  return (
    <div className="login login-fullpage">
      <h3>Tým (třída)</h3>

      {!currentTeam ? (
        <>
          <form onSubmit={tryTeamLogin} className="login-form">
            <input
              placeholder="Název týmu"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              aria-label="Název týmu"
            />
            <input
              placeholder="Heslo"
              type="password"
              value={teamPass}
              onChange={(e) => setTeamPass(e.target.value)}
              aria-label="Heslo týmu"
            />
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button className="btn small" onClick={tryTeamLogin} type="submit">Přihlásit tým</button>
              <button className="btn small" onClick={tryCreateTeam} type="button">Vytvořit tým</button>
            </div>
          </form>
          {teamMsg && <div className="error" style={{ marginTop: 8 }}>{teamMsg}</div>}

          {/* show quick list of existing teams for convenience */}
          {Object.keys(teams).length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: 12, color: "#666" }}>Dostupné týmy:</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                {Object.keys(teams).map((t) => (
                  <button
                    key={t}
                    className="sub-btn"
                    onClick={() => {
                      setTeamName(t)
                      setTeamMsg("")
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div style={{ marginBottom: 8 }}>
            Přihlášen do týmu: <strong>{currentTeam}</strong>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn small" onClick={onTeamLogout}>Odhlásit tým</button>
          </div>
        </>
      )}

      <hr style={{ margin: "12px 0" }} />

      <h4>Žák</h4>
      {currentTeam ? (
        <>
          {!currentUser ? (
            <form onSubmit={tryStudentLogin} className="login-form">
              <input
                placeholder="Jméno žáka"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                aria-label="Jméno žáka"
              />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button className="btn small" type="submit">Přihlásit se</button>
              </div>
            </form>
          ) : (
            <div>
              Přihlášen jako: <strong>{currentUser}</strong>
              <div style={{ marginTop: 8 }}>
                <button className="btn small" onClick={onStudentLogout}>Odhlásit</button>
              </div>
            </div>
          )}
          {studentMsg && <div className="error" style={{ marginTop: 8 }}>{studentMsg}</div>}
        </>
      ) : (
        <div style={{ color: "#666", fontSize: 13 }}>Přihlas se nejdřív do týmu (třídy), potom se přihlásí žák.</div>
      )}
    </div>
  )
}