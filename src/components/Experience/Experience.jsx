import React from "react";
import "./Experience.css";

function Experience() {
  const responsibilities = [
    "Sviluppo e manutenzione di applicazioni Kotlin per il progetto del cliente Stellantis nel settore automotive",
    "Sviluppo di soluzioni software per il cliente Stellantis, con attività su applicazioni, integrazione e gestione del codice",
    "Utilizzo di Git e GitHub per il versionamento e la gestione del codice",
    "Analisi, diagnosi e risoluzione di bug sulle applicazioni sviluppate",
    "Refactoring del codice per migliorarne manutenibilità, stabilità e qualità",
    "Scrittura di test unitari con Kotest e MockK secondo gli standard di qualità richiesti dal progetto",
    "Analisi della qualità del codice attraverso SonarQube",
    "Esperienza con reti CAN e centraline elettroniche, con interfacciamento tra software e hardware automotive",
    "Sviluppo di strumenti Python per automazione, integrazione e supporto ai processi del progetto",
    "Collaborazione con il team secondo metodologia Agile e Scrum, partecipando a sprint planning, sviluppo e revisioni periodiche",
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
            Software Developer presso NetCom Group, attualmente impegnato
            su un progetto per il cliente Stellantis nel settore automotive.
            Mi occupo principalmente di sviluppo e manutenzione software,
            con particolare attenzione a Kotlin, testing, qualità del codice,
            integrazione con sistemi elettronici e automazione.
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
                  <p className="experience-role">
                    Software Developer
                  </p>

                  <h3>NetCom Group</h3>

                  <span className="experience-location">
                    Napoli, Italia · Cliente: Stellantis
                  </span>
                </div>

                <span className="experience-status">
                  Attuale
                </span>
              </div>

              <p className="experience-description">
                Nel mio ruolo presso NetCom Group lavoro su un progetto
                dedicato al cliente Stellantis, operando nello sviluppo e
                nella manutenzione di applicazioni software per il settore
                automotive. L'attività comprende sviluppo Kotlin, debugging,
                testing, refactoring, qualità del codice e integrazione con
                sistemi elettronici e hardware.
              </p>

              <ul className="experience-list">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>
                    {responsibility}
                  </li>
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