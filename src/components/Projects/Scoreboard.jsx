import React, { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "../../hooks/useInView";

const points = [
  [0, 0],
  [15, 0],
  [15, 15],
  [30, 15],
  [40, 15],
];
const last = points.length - 1;

function Scoreboard() {
  const [ref, inView] = useInView("0px 0px -25% 0px");
  const [step, setStep] = useState(() => (prefersReducedMotion() ? last : 0));

  useEffect(() => {
    if (!inView || step === last) return;
    const timer = setTimeout(() => setStep(step + 1), 700);
    return () => clearTimeout(timer);
  }, [inView, step]);

  return (
    <div ref={ref} className="scoreboard" aria-hidden="true">
      {points[step].map((score, player) => (
        // La key cambia col punteggio: solo il numero nuovo ripete l'animazione.
        <span key={`${player}-${score}`}>{score}</span>
      ))}
    </div>
  );
}

export default Scoreboard;
