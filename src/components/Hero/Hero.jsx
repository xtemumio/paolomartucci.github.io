import React from "react";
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
            Sviluppatore software con esperienza nello sviluppo di
            applicazioni mobile e software, appassionato di tecnologia,
            automotive e innovazione.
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
            <span>PM</span>
          </div>

          <p>Foto professionale</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;