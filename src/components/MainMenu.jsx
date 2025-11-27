import React, { useState } from "react"

export default function MainMenu({ onSelect }) {
  const [expanded, setExpanded] = useState(null) // "MATEMATIKA" | "ČEŠTINA" | null

  function openSubject(s) {
    setExpanded((prev) => (prev === s ? null : s))
  }

  return (
    <div className="main-menu">
      <h2>Hlavní nabídka</h2>

      <div className="menu-row">
        <button className="menu-btn" onClick={() => openSubject("MATEMATIKA")}>
          MATEMATIKA
        </button>

        <button className="menu-btn" onClick={() => openSubject("ČEŠTINA")}>
          ČEŠTINA
        </button>
      </div>

      {expanded === "MATEMATIKA" && (
        <div className="submenu">
          <h3>Matematika — výběr aktivity</h3>
          <button className="sub-btn" onClick={() => onSelect("MATEMATIKA", "SČÍTÁNÍ")}>
            SČÍTÁNÍ
          </button>
          {/* sem lze přidat další aktivity */}
        </div>
      )}

      {expanded === "ČEŠTINA" && (
        <div className="submenu">
          <h3>Čeština — výběr aktivity</h3>
          <div className="placeholder-small">Obsah bude brzy dostupný.</div>
        </div>
      )}
    </div>
  )
}