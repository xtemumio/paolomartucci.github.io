import React from "react";
import { profile } from "../../data/profile";
import PhoneSlides from "./PhoneSlides";
import "./Hero.css";

function Hero({ t }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>
            Android <span>Developer</span>
          </h1>

          <p className="hero-description">{t.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              {t.projects}
            </a>
            <a
              href={profile.cv}
              download="Paolo_Martucci_CV.pdf"
              className="button"
            >
              {t.cv}
            </a>
          </div>
        </div>

        <PhoneSlides t={t} />
      </div>
    </section>
  );
}

export default Hero;
