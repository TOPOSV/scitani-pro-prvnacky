import React, { useEffect, useState } from "react"
import AdditionGame from "./components/AdditionGame"
import Login from "./components/Login"
import Leaderboard from "./components/Leaderboard"
import MainMenu from "./components/MainMenu"
import "./index.css"

const STORAGE_TEAMS = "scitani_teams"
const STORAGE_CURRENT_TEAM = "scitani_current_team"
const STORAGE_CURRENT_USER = "scitani_current_user"

function loadTeams() {
  try {
    const raw = localStorage.getItem(STORAGE_TEAMS)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveTeams(teams) {
  localStorage.setItem(STORAGE_TEAMS, JSON.stringify(teams))
}

export default function App() {
  const [teams, setTeams] = useState(() => loadTeams())
  const [currentTeam, setCurrentTeam] = useState(() => localStorage.getItem(STORAGE_CURRENT_TEAM) || "")
  const [currentUser, setCurrentUser] = useState(() => localStorage.getItem(STORAGE_CURRENT_USER) || "")

  // navigation
  const [subject, setSubject] = useState(null)
  const [activity, setActivity] = useState(null)

  // full-page navigation: null = normal app, "login" = login page, "leaderboard" = leaderboard page
  const [page, setPage] = useState(null)

  useEffect(() => {
    saveTeams(teams)
  }, [teams])

  useEffect(() => {
    if (currentTeam) localStorage.setItem(STORAGE_CURRENT_TEAM, currentTeam)
    else localStorage.removeItem(STORAGE_CURRENT_TEAM)
  }, [currentTeam])

  useEffect(() => {
    if (currentUser) localStorage.setItem(STORAGE_CURRENT_USER, currentUser)
    else localStorage.removeItem(STORAGE_CURRENT_USER)
  }, [currentUser])

  // Team management
  function handleCreateTeam(teamName, password) {
    const name = teamName.trim()
    if (!name) return { ok: false, message: "Zadej název týmu." }
    if (teams[name]) return { ok: false, message: "Tým již existuje." }
    const copy = { ...teams }
    copy[name] = { password: password || "", members: {} }
    setTeams(copy)
    setCurrentTeam(name)
    return { ok: true }
  }

  function handleTeamLogin(teamName, password) {
    const team = teams[teamName]
    if (!team) return { ok: false, message: "Tým neexistuje." }
    if ((team.password || "") !== (password || "")) return { ok: false, message: "Špatné heslo." }
    setCurrentTeam(teamName)
    return { ok: true }
  }

  function handleTeamLogout() {
    setCurrentTeam("")
    setCurrentUser("")
  }

  // Student login within a team
  function handleStudentLogin(username) {
    if (!currentTeam) return { ok: false, message: "Přihlas se nejdřív do týmu." }
    const clean = username.trim()
    if (!clean) return { ok: false, message: "Zadej jméno žáka." }
    setTeams((t) => {
      const copy = { ...t }
      if (!copy[currentTeam]) copy[currentTeam] = { password: "", members: {} }
      if (!(clean in copy[currentTeam].members)) copy[currentTeam].members[clean] = 0
      return copy
    })
    setCurrentUser(clean)
    return { ok: true }
  }

  function handleStudentLogout() {
    setCurrentUser("")
  }

  // Score updates per team/member
  function handleScoreDelta(delta) {
    if (!currentTeam || !currentUser) return
    setTeams((t) => {
      const copy = { ...t }
      if (!copy[currentTeam]) copy[currentTeam] = { password: "", members: {} }
      if (!(currentUser in copy[currentTeam].members)) copy[currentTeam].members[currentUser] = 0
      copy[currentTeam].members[currentUser] = copy[currentTeam].members[currentUser] + delta
      if (copy[currentTeam].members[currentUser] < 0) copy[currentTeam].members[currentUser] = 0
      return copy
    })
  }

  function handleResetScore(username) {
    if (!currentTeam) return
    setTeams((t) => {
      const copy = { ...t }
      if (copy[currentTeam] && copy[currentTeam].members && username in copy[currentTeam].members) {
        copy[currentTeam].members[username] = 0
      }
      return copy
    })
  }

  function handleDeleteTeam(teamName) {
    const copy = { ...teams }
    delete copy[teamName]
    setTeams(copy)
    if (currentTeam === teamName) {
      setCurrentTeam("")
      setCurrentUser("")
    }
  }

  function handleSelectMenu(selSubject, selActivity = null) {
    setSubject(selSubject)
    setActivity(selActivity)
    setPage(null) // go back to app view if selecting menu
  }

  function handleBackToMenu() {
    setActivity(null)
    setSubject(null)
    setPage(null)
  }

  const currentScore =
    currentTeam && currentUser && teams[currentTeam] && teams[currentTeam].members
      ? teams[currentTeam].members[currentUser] ?? 0
      : 0

  return (
    <div className="app">
      <header className="site-header">
        <div className="title-wrap">
          <h1>🧮 Sčítání pro prvňáčky</h1>
          <p className="subtitle">Vyber předmět, přihlas se do týmu a přihlaš žáka.</p>
        </div>

        <nav className="header-links" aria-label="Hlavní odkazy">
          <button className="header-link" onClick={() => setPage("login")}>Přihlášení</button>
          <button className="header-link" onClick={() => setPage("leaderboard")}>Žebříček</button>
        </nav>
      </header>

      <main>
        {page === "login" ? (
          <div className="page-shell">
            <div className="page-header">
              <button className="btn small" onClick={() => setPage(null)}>← Zpět</button>
              <h2>Přihlášení / Správa týmů</h2>
            </div>
            <div className="page-content">
              <Login
                teams={teams}
                currentTeam={currentTeam}
                currentUser={currentUser}
                onCreateTeam={handleCreateTeam}
                onTeamLogin={handleTeamLogin}
                onTeamLogout={handleTeamLogout}
                onStudentLogin={handleStudentLogin}
                onStudentLogout={handleStudentLogout}
              />
            </div>
          </div>
        ) : page === "leaderboard" ? (
          <div className="page-shell">
            <div className="page-header">
              <button className="btn small" onClick={() => setPage(null)}>← Zpět</button>
              <h2>Žebříček týmů / třídy</h2>
            </div>
            <div className="page-content">
              <Leaderboard
                teams={teams}
                currentTeam={currentTeam}
                onResetUser={handleResetScore}
                onDeleteTeam={handleDeleteTeam}
              />
            </div>
          </div>
        ) : (
          // normal app layout
          <div className="main-grid">
            <aside>
              <div style={{ marginTop: 6 }}>
                <div className="welcome-compact">
                  Tým: <strong>{currentTeam || "—"}</strong>
                </div>
                <div className="welcome-compact" style={{ marginTop: 6 }}>
                  Žák: <strong>{currentUser || "—"}</strong>
                </div>
              </div>

              <Leaderboard
                teams={teams}
                currentTeam={currentTeam}
                onResetUser={handleResetScore}
                onDeleteTeam={handleDeleteTeam}
              />
            </aside>

            <section>
              {!subject ? (
                <MainMenu onSelect={handleSelectMenu} />
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <div>
                      <strong>{subject}</strong>
                      {activity ? ` › ${activity}` : null}
                    </div>
                    <div>
                      <button className="btn small" onClick={handleBackToMenu}>
                        ← Zpět na výběr
                      </button>
                    </div>
                  </div>

                  {subject === "MATEMATIKA" && activity === "SČÍTÁNÍ" && (
                    <AdditionGame
                      currentUser={currentUser}
                      userScore={currentScore}
                      onScoreDelta={handleScoreDelta}
                    />
                  )}

                  {subject === "MATEMATIKA" && !activity && (
                    <div className="placeholder">Vyber aktivitu v rámci MATEMATIKA (např. Sčítání).</div>
                  )}

                  {subject === "ČEŠTINA" && <div className="placeholder">Sekce ČEŠTINA ještě není hotová — brzy přibude obsah.</div>}
                </>
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <small>Navrženo pro školní procvičování • Lokální žebříček (localStorage)</small>
        <div className="credit">Federico Costa 2025</div>
      </footer>
    </div>
  )
}