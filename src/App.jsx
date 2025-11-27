import React, { useEffect, useState } from "react"
import AdditionGame from "./components/AdditionGame"
import Login from "./components/Login"
import Leaderboard from "./components/Leaderboard"
import MainMenu from "./components/MainMenu"
import "./index.css"

const STORAGE_USERS = "scitani_users"
const STORAGE_CURRENT = "scitani_current_user"

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_USERS)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users))
}

export default function App() {
  const [users, setUsers] = useState(() => loadUsers())
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem(STORAGE_CURRENT) || ""
  })

  // UI navigation: subject (MATEMATIKA / CESTINA) and activity (e.g. SCITANI)
  const [subject, setSubject] = useState(null)
  const [activity, setActivity] = useState(null)

  useEffect(() => {
    saveUsers(users)
  }, [users])

  useEffect(() => {
    if (currentUser) localStorage.setItem(STORAGE_CURRENT, currentUser)
    else localStorage.removeItem(STORAGE_CURRENT)
  }, [currentUser])

  function handleLogin(username) {
    const clean = username.trim()
    setUsers((u) => {
      const copy = { ...u }
      if (!(clean in copy)) copy[clean] = 0
      return copy
    })
    setCurrentUser(clean)
  }

  function handleLogout() {
    setCurrentUser("")
  }

  function handleScoreDelta(delta) {
    if (!currentUser) return
    setUsers((u) => {
      const copy = { ...u }
      if (!(currentUser in copy)) copy[currentUser] = 0
      copy[currentUser] = copy[currentUser] + delta
      return copy
    })
  }

  function handleResetScore(username) {
    setUsers((u) => {
      const copy = { ...u }
      copy[username] = 0
      return copy
    })
  }

  function handleSelectMenu(selSubject, selActivity = null) {
    setSubject(selSubject)
    setActivity(selActivity)
  }

  function handleBackToMenu() {
    setActivity(null)
    setSubject(null)
  }

  // compute current user's score
  const currentScore = currentUser ? users[currentUser] ?? 0 : 0

  return (
    <div className="app">
      <header>
        <h1>🧮 Sčítání pro prvňáčky</h1>
        <p className="subtitle">Vyber předmět, přihlas se a zacvič si.</p>
      </header>

      <main className="main-grid">
        <aside>
          {/* Login visible on main screen (always available) */}
          <Login onLogin={handleLogin} />
          <div style={{ marginTop: 12 }}>
            <div className="welcome-compact">
              Přihlášen: <strong>{currentUser || "—"}</strong>
            </div>
            <div style={{ marginTop: 8 }}>
              <button
                className="btn small"
                onClick={() => (currentUser ? handleLogout() : null)}
                disabled={!currentUser}
              >
                Odhlásit
              </button>
            </div>
          </div>

          <Leaderboard
            users={users}
            currentUser={currentUser}
            onResetUser={handleResetScore}
            onLogout={handleLogout}
          />
        </aside>

        <section>
          {/* If no subject selected, show main menu */}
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

              {/* MATEMATIKA / ČEŠTINA branches */}
              {subject === "MATEMATIKA" && activity === "SČÍTÁNÍ" && (
                <AdditionGame
                  currentUser={currentUser}
                  userScore={currentScore}
                  onScoreDelta={handleScoreDelta}
                />
              )}

              {subject === "MATEMATIKA" && !activity && (
                <div className="placeholder">
                  Vyber aktivitu v rámci MATEMATIKA (např. Sčítání).
                </div>
              )}

              {subject === "ČEŠTINA" && (
                <div className="placeholder">
                  Sekce ČEŠTINA ještě není hotová — brzy přibude obsah.
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <small>Navrženo pro školní procvičování • Lokální žebříček (localStorage)</small>
        <div className="credit">Federico Costa 2025</div>
      </footer>
    </div>
  )
}