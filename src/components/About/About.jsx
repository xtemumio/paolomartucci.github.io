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
              Sono Paolo Martucci, Software Developer con esperienza nel settore automotive e nello
              sviluppo di applicazioni Kotlin. Nel mio percorso professionale ho lavorato su sviluppo
              e manutenzione software, integrazione, testing e miglioramento della qualità del codice.
            </p>

            <p>
              Ho maturato esperienza con Kotlin, Python, Git e GitHub, reti CAN e strumenti
              di automazione. Mi interessa costruire soluzioni affidabili e manutenibili,
              analizzando i problemi con attenzione e cercando
              continuamente modi per migliorare il codice e i processi di sviluppo.
            </p>

            <p>
              Lavoro in team secondo metodologie Agile e Scrum
              e considero ogni progetto un'opportunità per ampliare le mie competenze.
              Sono particolarmente interessato all'evoluzione del software,
              all'intelligenza artificiale e alle tecnologie applicate al mondo automotive.
            </p>
          </div>

          <div className="about-highlight">
            <span className="about-highlight-label">Il mio approccio</span>

            <p>
              Problem solving,
              attenzione ai dettagli
              e qualità del codice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;