import React from "react";
import avatar from "../../assets/images/foto.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow">Portfolio personale</p>

          <h1>
            Ciao, sono <span>Paolo.</span>
          </h1>

          <h2>Software Developer</h2>

          <p className="hero-description">
            Software Developer con esperienza nel settore automotive e nello sviluppo di applicazioni Kotlin. Appassionato di tecnologia e sviluppo software, lavoro su soluzioni affidabili e manutenibili, con competenze in Python, Git/GitHub, reti CAN e automazione.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Vedi i miei progetti
            </a>

            <a href="#contact" className="button button-secondary">
              Contattami
            </a>
          </div>
        </div>

        <div className="hero-image-placeholder">
          <div className="hero-avatar">
            <img
              src={avatar}
              alt="Paolo Martucci"
              className="hero-avatar-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;