import React from "react";
import garageHome from "../../assets/images/garage-home.webp";
import { profile } from "../../data/portfolio";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>
            Android <span>Developer</span>
          </h1>

          <p className="hero-description">{profile.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Guarda i progetti
            </a>
            <a
              href={profile.cv}
              download="Paolo_Martucci_CV.pdf"
              className="button"
            >
              Scarica il CV
            </a>
          </div>
        </div>

        <figure className="hero-figure">
          <figcaption>Garage, una mia app in Kotlin Multiplatform</figcaption>
          <div className="phone">
            <img
              src={garageHome}
              width="620"
              height="1342"
              alt="Schermata principale di Garage: chilometri, prossima scadenza, spese e consumi di un'auto"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}

export default Hero;
