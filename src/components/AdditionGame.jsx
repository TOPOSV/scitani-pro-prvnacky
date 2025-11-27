import React, { useEffect, useState } from "react"

const MAX_SUM = 10
const ANSWER_OPTIONS = Array.from({ length: MAX_SUM + 1 }, (_, i) => i)

function randomProblem() {
  const a = Math.floor(Math.random() * (MAX_SUM + 1))
  const b = Math.floor(Math.random() * (MAX_SUM - a + 1))
  return { a, b }
}

export default function AdditionGame({ currentUser, userScore = 0, onScoreDelta }) {
  const [problem, setProblem] = useState(randomProblem())
  const [feedback, setFeedback] = useState("") // 'correct' | 'wrong' | ''
  const [tries, setTries] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [locked, setLocked] = useState(false)

  useEffect(() => {
    setFeedback("")
    setShowAnswer(false)
    setLocked(false)
  }, [problem])

  function handleChoose(n) {
    if (locked) return
    setLocked(true)
    const correct = problem.a + problem.b
    setTries((t) => t + 1)
    if (n === correct) {
      setFeedback("correct")
      // +1 bod
      if (typeof onScoreDelta === "function") onScoreDelta(1)
      setTimeout(() => setProblem(randomProblem()), 900)
    } else {
      setFeedback("wrong")
      // -1 bod
      if (typeof onScoreDelta === "function") onScoreDelta(-1)
      setTimeout(() => setLocked(false), 900)
    }
  }

  function nextProblem() {
    setProblem(randomProblem())
  }

  function revealAnswer() {
    setShowAnswer(true)
    setLocked(true)
  }

  const correctAnswer = problem.a + problem.b

  return (
    <section className="game">
      <div className="score-row">
        <div className="score">Skóre ({currentUser}): {userScore} / Pokusy: {tries}</div>
        <div className="controls">
          <button className="btn small" onClick={nextProblem}>Nový příklad</button>
          <button className="btn small" onClick={revealAnswer}>Ukázat odpověď</button>
        </div>
      </div>

      <div className="problem-card" aria-live="polite">
        <div className="term">{problem.a}</div>
        <div className="operator">+</div>
        <div className="term">{problem.b}</div>
        <div className="operator">=</div>
        <div className="answer-box">{feedback === "correct" ? "✅" : feedback === "wrong" ? "❌" : "?"}</div>
      </div>

      <div className="options">
        {ANSWER_OPTIONS.map((n) => (
          <button
            key={n}
            className={`num-btn ${showAnswer && n === correctAnswer ? "highlight" : ""}`}
            onClick={() => handleChoose(n)}
            disabled={locked && !(showAnswer && n === correctAnswer)}
            aria-label={`Volba ${n}`}
          >
            {n}
          </button>
        ))}
      </div>

      {showAnswer && (
        <div className="reveal">
          Správně: <strong>{correctAnswer}</strong>
        </div>
      )}

      <div className="hint">Tip: Sčítej od většího čísla, nebo si pomoz prsty ✋</div>
    </section>
  )
}