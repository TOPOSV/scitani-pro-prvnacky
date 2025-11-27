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
      if (typeof onScoreDelta === "function") onScoreDelta(1)
      // leave a bit of time for animation, then next problem
      setTimeout(() => setProblem(randomProblem()), 900)
    } else {
      setFeedback("wrong")
      if (typeof onScoreDelta === "function") onScoreDelta(-1)
      // allow retry after short animation
      setTimeout(() => setLocked(false), 700)
      setTimeout(() => setFeedback(""), 700)
    }
  }

  function nextProblem() {
    setProblem(randomProblem())
  }

  function revealAnswer() {
    setShowAnswer(true)
    setLocked(true)
    setFeedback("") // show neutral reveal
  }

  const correctAnswer = problem.a + problem.b
  const animClass = feedback === "correct" ? "animate-correct" : feedback === "wrong" ? "animate-wrong" : ""

  return (
    <section className="game">
      <div className="score-row spaced-score">
        <div className="score">Skóre ({currentUser || "—"}): {userScore} / Pokusy: {tries}</div>
        <div className="controls">
          <button className="btn small" onClick={nextProblem}>Nový příklad</button>
          <button className="btn small" onClick={revealAnswer}>Ukázat odpověď</button>
        </div>
      </div>

      <div className={`problem-card ${animClass}`} aria-live="polite">
        <div className="term-inline">
          <div className="term large-term" aria-hidden>{problem.a}</div>
          <div className="operator large-op">+</div>
          <div className="term large-term" aria-hidden>{problem.b}</div>
          <div className="operator large-op">=</div>
          <div
            className={`answer-box large-answer ${feedback === "correct" ? "ok" : feedback === "wrong" ? "bad" : ""}`}
            aria-live="polite"
          >
            {feedback === "correct" ? "✅" : feedback === "wrong" ? "❌" : (showAnswer ? correctAnswer : "?")}
          </div>
        </div>
      </div>

      <div className="options options-large">
        {ANSWER_OPTIONS.map((n) => {
          const isCorrect = showAnswer && n === correctAnswer
          return (
            <button
              key={n}
              className={`num-btn large ${isCorrect ? "highlight" : ""} ${feedback === "correct" && n === correctAnswer ? "just-correct" : ""}`}
              onClick={() => handleChoose(n)}
              disabled={locked && !(showAnswer && n === correctAnswer)}
              aria-label={`Volba ${n}`}
            >
              {n}
            </button>
          )
        })}
      </div>

      {showAnswer && (
        <div className="reveal">Správně: <strong>{correctAnswer}</strong></div>
      )}

      <div className="hint">Tip: Sčítej od většího čísla, nebo si pomoz prsty ✋</div>
    </section>
  )
}