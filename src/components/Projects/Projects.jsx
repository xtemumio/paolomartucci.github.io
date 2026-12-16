import React from "react";
import garageDesktop from "../../assets/images/garage-desktop.webp";
import garageSpese from "../../assets/images/garage-spese.webp";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import GaragePhones from "./GaragePhones";
import Scoreboard from "./Scoreboard";
import "./Projects.css";

const garageTags = ["Kotlin Multiplatform", "Compose Multiplatform", "Ktor", "SQLite", "Coroutines", "WorkManager"];

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Projects({ title, garage, t }) {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2 className="section-title">{title}</h2>

        <ScrollReveal>
          <article className="garage">
            <div className="garage-intro">
              <div>
                <h3>Garage</h3>
                <p className="garage-tagline">{garage.tagline}</p>
              </div>
              <p>{garage.description}</p>
            </div>

            <figure>
              <GaragePhones t={garage} />
              <div className="garage-stage">
                <img
                  className="garage-desktop"
                  src={garageDesktop}
                  width="1800"
                  height="1125"
                  loading="lazy"
                  alt={garage.desktopAlt}
                />
                <div className="phone garage-phone">
                  <img
                    src={garageSpese}
                    width="620"
                    height="1342"
                    loading="lazy"
                    alt={garage.phoneAlt}
                  />
                </div>
              </div>
              <figcaption>{garage.note}</figcaption>
            </figure>

            <dl className="garage-facts">
              {garage.facts.map((fact, index) => (
                <div key={index}>
                  <dt>{fact.title}</dt>
                  <dd>{fact.text}</dd>
                </div>
              ))}
            </dl>

            <Tags items={garageTags} />
          </article>
        </ScrollReveal>

        <div className="projects-grid">
          {t.items.map((project, index) => {
            const isScorekeeper = index === 0;
            return (
              <ScrollReveal key={index}>
                <article className={`project ${isScorekeeper ? "project-wide" : ""}`}>
                  {isScorekeeper && <Scoreboard />}

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="project-kind">{project.kind}</p>
                    <p>{project.description}</p>
                    <Tags items={project.tags} />
                    {project.link && (
                      <a
                        className="project-link"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.code}
                      </a>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
