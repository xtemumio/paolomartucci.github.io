import React from "react";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import { garage, projects } from "../../data/portfolio";
import "./Projects.css";

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2 className="section-title">Progetti</h2>

        <ScrollReveal>
          <article className="garage">
            <div className="garage-intro">
              <div>
                <h3>{garage.title}</h3>
                <p className="garage-tagline">{garage.tagline}</p>
              </div>
              <p>{garage.description}</p>
            </div>

            <figure>
              <div className="garage-stage">
                <img
                  className="garage-desktop"
                  src={garage.desktop}
                  width="1800"
                  height="1125"
                  loading="lazy"
                  alt="Garage su desktop: scadenze e ultimi interventi di un'auto"
                />
                <div className="phone garage-phone">
                  <img
                    src={garage.mobile}
                    width="620"
                    height="1342"
                    loading="lazy"
                    alt="Garage su telefono: spese dell'anno divise per voce"
                  />
                </div>
              </div>
              <figcaption>Schermate reali dell'app, con dati di esempio.</figcaption>
            </figure>

            <dl className="garage-facts">
              {garage.facts.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>

            <Tags items={garage.tags} />
          </article>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map((project) => (
            <ScrollReveal key={project.title}>
              <article className={`project ${project.scoreboard ? "project-wide" : ""}`}>
                {project.scoreboard && (
                  <div className="scoreboard" aria-hidden="true">
                    <span>40</span>
                    <span>15</span>
                  </div>
                )}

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
                      Codice su GitHub
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
