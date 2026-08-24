import React from "react";
import "./Experience.css";

function Experience() {
  const responsibilities = [
    "Sviluppo di applicazioni software per il settore automotive",
    "Sviluppo e manutenzione di applicazioni Kotlin",
    "Utilizzo di Git e GitHub per il versionamento del codice",
    "Analisi e risoluzione di bug",
    "Refactoring e miglioramento della qualità del codice",
    "Scrittura e manutenzione di test",
    "Esperienza con reti CAN e centraline elettroniche",
    "Sviluppo di strumenti Python per automazione e integrazione",
    "Collaborazione in team secondo metodologia Agile e Scrum",
  ];

  return (
    <section className="experience section" id="experience">
      <div className="container experience-container">
        <div className="experience-header">
          <p className="section-eyebrow">Esperienza</p>

          <h2>
            Crescere attraverso
            <br />
            l'esperienza sul campo.
          </h2>

          <p className="experience-intro">
            Un percorso professionale che mi ha permesso di lavorare su
            software e tecnologie legate al mondo automotive, sviluppando
            competenze tecniche e capacità di collaborazione in team.
          </p>
        </div>

        <div className="experience-timeline">
          <div className="timeline-line"></div>

          <article className="experience-item">
            <div className="experience-period">
              <span>Set 2023</span>
              <span className="period-line"></span>
              <span>Oggi</span>
            </div>

            <div className="timeline-dot"></div>

            <div className="experience-card">
              <div className="experience-card-header">
                <div>
                  <p className="experience-role">Software Developer</p>
                  <h3>NetCom Group</h3>
                  <span className="experience-location">Napoli, Italia</span>
                </div>

                <span className="experience-status">Attuale</span>
              </div>

              <p className="experience-description">
                Sviluppo di soluzioni software e strumenti per clienti del
                settore automotive, lavorando su applicazioni, integrazione e
                qualità del codice.
              </p>

              <ul className="experience-list">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Experience;