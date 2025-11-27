import React, { useState } from "react"

export default function Login({ onLogin }) {
  const [name, setName] = useState("")
  const [err, setErr] = useState("")

  function submit(e) {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) {
      setErr("Zadej své jméno.")
      return
    }
    if (clean.length > 20) {
      setErr("Jméno je moc dlouhé (max 20 znaků).")
      return
    }
    setErr("")
    onLogin(clean)
  }

  return (
    <section className="login">
      <h2>Přihlášení / Zadej jméno</h2>
      <form onSubmit={submit} className="login-form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tvoje jméno"
          aria-label="Jméno"
        />
        <button className="btn" type="submit">Přihlásit</button>
      </form>
      {err && <div className="error">{err}</div>}
      <div className="login-hint">Jméno nepotřebuje heslo — volíme rychlé přihlášení pro děti.</div>
    </section>
  )
}