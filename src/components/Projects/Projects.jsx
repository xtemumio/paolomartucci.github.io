import React, { useEffect, useRef, useState } from "react";
import "./Projects.css";

function ProjectCard({ project, index, visible }) {
  return (
    <article
      className={`project-card ${
        project.featured
          ? "project-card-featured"
          : ""
      } ${visible ? "project-card-visible" : ""}`}
      style={{
        "--card-delay": `${index * 120}ms`,
      }}
    >
      <div className="project-image">
        <div className="project-image-content">
          {project.featured && (
            <span className="project-featured-label">
              PROGETTO PRINCIPALE
            </span>
          )}

          <span className="project-image-title">
            {project.imageLabel}
          </span>
        </div>
      </div>

      <div className="project-content">
        <div className="project-title-row">
          <h3>{project.title}</h3>

          {project.featured && (
            <span className="project-status">
              Professionale
            </span>
          )}
        </div>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-technologies">
          {project.technologies.map(
            (technology) => (
              <span
                className={`project-tag ${
                  project.featuredTags?.includes(
                    technology
                  )
                    ? "project-tag-featured"
                    : ""
                }`}
                key={technology}
              >
                {technology}
              </span>
            )
          )}
        </div>

        <div className="project-links">
          {project.github ? (
            <>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub: ${project.title}`}
              >
                GitHub
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Vedi progetto: ${project.title}`}
              >
                Vedi repository →
              </a>
            </>
          ) : (
            <>
              <span className="project-private">
                Progetto professionale
              </span>

              <span className="project-private">
                Dettagli tecnici
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ projects }) {
  const rowRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const row = rowRef.current;

    if (!row) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(row);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(row);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={rowRef}
      className={`projects-row ${
        visible
          ? "projects-row-visible"
          : ""
      }`}
    >
      <div className="projects-row-grid">
        {projects.map(
          (project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              visible={visible}
            />
          )
        )}
      </div>
    </div>
  );
}

function Projects() {
  const [columns, setColumns] = useState(2);

  const projects = [
    {
      title:
        "KPI Automation & CAN Control",

      imageLabel:
        "Python · CAN · Automotive",

      featured: true,

      description:
        "Sviluppo di uno strumento di automazione in Python per trasformare in un processo automatico la misurazione delle KPI delle applicazioni a ogni rilascio. L'applicazione interagisce con l'hardware automotive attraverso la libreria python-CAN, controllando centraline ETM ed ECU tramite Vector e canali CAN virtualizzati.",

      technologies: [
        "Python",
        "python-CAN",
        "CAN",
        "Vector",
        "ETM",
        "ECU",
        "Automazione",
      ],

      featuredTags: [
        "Python",
        "python-CAN",
        "CAN",
        "Vector",
        "ETM",
        "ECU",
      ],

      github: null,
    },

    {
      title:
        "GitHub Repository Explorer",

      imageLabel:
        "Kotlin · Android · GitHub API",

      description:
        "Applicazione Android sviluppata in Kotlin che consente di autenticarsi tramite GitHub OAuth, visualizzare i propri repository, consultarne dettagli e statistiche ed esplorare il profilo GitHub. Il progetto utilizza Retrofit per le API, Picasso per il caricamento delle immagini e un'architettura MVVM.",

      technologies: [
        "Kotlin",
        "Android",
        "GitHub OAuth",
        "Retrofit",
        "MVVM",
        "GitHub API",
      ],

      featuredTags: [
        "Kotlin",
      ],

      github:
        "https://github.com/xtemumio/GitHubRepo",
    },
  ];

  useEffect(() => {
    function updateColumns() {
      if (window.innerWidth <= 700) {
        setColumns(1);
      } else {
        setColumns(2);
      }
    }

    updateColumns();

    window.addEventListener(
      "resize",
      updateColumns
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateColumns
      );
    };
  }, []);

  const projectRows = [];

  for (
    let i = 0;
    i < projects.length;
    i += columns
  ) {
    projectRows.push(
      projects.slice(
        i,
        i + columns
      )
    );
  }

  return (
    <section
      className="projects"
      id="projects"
    >
      <div className="container projects-header">
        <p className="section-eyebrow">
          PROGETTI
        </p>

        <h2>
          Idee trasformate
          <br />
          in progetti concreti.
        </h2>

        <p className="projects-intro">
          Una selezione di progetti personali
          e professionali che raccontano il mio
          approccio allo sviluppo software,
          dall'automazione in ambito automotive
          alle applicazioni Android.
        </p>
      </div>

      <div className="projects-rows">
        <div className="container">
          {projectRows.map(
            (row, index) => (
              <ProjectRow
                key={`project-row-${index}`}
                projects={row}
              />
            )
          )}
        </div>
      </div>

      <div className="container">
        <p className="projects-scroll-hint">
          Scorri per esplorare i progetti ↓
        </p>
      </div>
    </section>
  );
}

export default Projects;