import React from "react";
import "./About.css";


function About() {
  return (
    <section className="about section" id="about">
      <div className="container about-container">
        <div className="about-header">
          <p className="section-eyebrow">Chi sono</p>

          <h2>
            Tecnologia, curiosità
            <br />
            e voglia di crescere.
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              Sono Paolo Martucci, uno sviluppatore software con una forte
              passione per la tecnologia e per tutto ciò che può essere creato
              attraverso il software.
            </p>

            <p>
              Mi piace affrontare problemi complessi, capire come funzionano le
              cose e trasformare idee in soluzioni concrete. Nel mio percorso
              professionale ho maturato esperienza nello sviluppo software,
              lavorando in particolare su applicazioni e strumenti destinati al
              settore automotive.
            </p>

            <p>
              Sono particolarmente interessato allo sviluppo di nuove
              tecnologie, all'intelligenza artificiale e al mondo automotive.
              Considero ogni progetto un'opportunità per imparare qualcosa di
              nuovo e migliorare continuamente le mie competenze.
            </p>
          </div>

          <div className="about-highlight">
            <span className="about-highlight-label">Il mio approccio</span>

            <p>
              Curiosità, attenzione ai dettagli e miglioramento continuo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;