import React from "react";
import "./Education.css";

function Education() {
  return (
    <section className="education section" id="education">
      <div className="container education-container">
        <div className="education-header">
          <p className="section-eyebrow">Formazione</p>

          <h2>
            Le basi del mio
            <br />
            percorso tecnologico.
          </h2>
        </div>

        <article className="education-card">
          <div className="education-period">
            <span>2018</span>
            <span className="education-period-line"></span>
            <span>2022</span>
          </div>

          <div className="education-content">
            <p className="education-type">Diploma</p>

            <h3>ITIS Francesco Giordani</h3>

            <p className="education-location">Caserta, Italia</p>

            <p className="education-description">
              Diploma in Informatica e Telecomunicazioni, con una formazione orientata all'informatica, allo sviluppo software e alle tecnologie di base che hanno contribuito a costruire il mio percorso professionale.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;