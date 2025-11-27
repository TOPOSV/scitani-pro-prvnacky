import React, { useEffect, useState } from "react"
import AdditionGame from "./components/AdditionGame"
import Login from "./components/Login"
import Leaderboard from "./components/Leaderboard"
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

  return (
    <div className="app">
      <header>
        <h1>🧮 Sčítání pro prvňáčky</h1>
        <p className="subtitle">Vyber správnou odpověď — jednoduché a zábavné.</p>
      </header>

      <main>
        {!currentUser ? (
          <Login onLogin={handleLogin} />
        ) : (
          <>
            <div className="top-row">
              <div className="welcome">
                Přihlášen: <strong>{currentUser}</strong>
              </div>
              <div className="controls">
                <button className="btn small" onClick={() => handleLogout()}>
                  Odhlásit
                </button>
              </div>
            </div>

            <AdditionGame
              currentUser={currentUser}
              userScore={users[currentUser] ?? 0}
              onScoreDelta={handleScoreDelta}
            />

            <Leaderboard
              users={users}
              currentUser={currentUser}
              onResetUser={handleResetScore}
              onLogout={handleLogout}
            />
          </>
        )}
      </main>

      <footer className="site-footer">
        <small>Navrženo pro školní procvičování • Lokální žebříček (localStorage)</small>
        <div className="credit">Federico Costa 2025</div>
      </footer>
    </div>
  )
}