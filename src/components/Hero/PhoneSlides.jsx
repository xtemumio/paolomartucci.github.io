import React, { useEffect, useState } from "react";
import home from "../../assets/images/garage-home.webp";
import interventi from "../../assets/images/garage-interventi.webp";
import scadenze from "../../assets/images/garage-scadenze.webp";
import spese from "../../assets/images/garage-spese.webp";
import { prefersReducedMotion } from "../../hooks/useInView";

const screens = [home, interventi, scadenze, spese];
const SCREEN_TIME = 3500;

function PhoneSlides({ t }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setCurrent((index) => (index + 1) % screens.length),
      SCREEN_TIME
    );
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <figure className="hero-figure">
      <figcaption>
        {t.caption}
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? t.pause : t.play}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5l11 7-11 7z"} />
          </svg>
        </button>
      </figcaption>

      <div
        className="phone hero-phone"
        role="img"
        aria-label={t.screens}
      >
        {screens.map((src, index) => (
          <img
            key={src}
            src={src}
            width="620"
            height="1342"
            alt=""
            className={index === current ? "active" : undefined}
          />
        ))}
      </div>
    </figure>
  );
}

export default PhoneSlides;
