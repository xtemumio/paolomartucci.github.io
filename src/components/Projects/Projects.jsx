
import React from "react";
import { useEffect, useRef, useState } from "react";
import "./Projects.css";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <span>Anteprima progetto</span>
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span className="project-tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <div className="project-links">
          <a
            href={project.github}
            aria-label={`GitHub: ${project.title}`}
          >
            GitHub
          </a>

          <a
            href={project.demo}
            aria-label={`Vedi progetto: ${project.title}`}
          >
            Vedi progetto →
          </a>
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ projects }) {
  const sceneRef = useRef(null);
  const gridRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [sceneHeight, setSceneHeight] = useState(null);
  const [stickyOffset, setStickyOffset] = useState(0);

  useEffect(() => {
    function getAnimationDistance() {
      if (window.innerWidth <= 700) {
        return Math.round(window.innerHeight * 0.4);
      }

      return Math.round(window.innerHeight * 0.5);
    }

    function getStickyOffset() {
      const scene = sceneRef.current;

      if (!scene) return 0;

      const styles = getComputedStyle(scene);

      const value = styles
        .getPropertyValue("--projects-sticky-offset")
        .trim();

      return Number.parseFloat(value) || 0;
    }

    function updateSceneHeight() {
      const grid = gridRef.current;

      if (!grid) return;

      const rowHeight = grid.offsetHeight;
      const animationDistance = getAnimationDistance();
      const offset = getStickyOffset();

      /*
         IMPORTANTE:

         La scena deve contenere:
         - l'altezza reale delle card
         - lo spazio necessario al top sticky
         - lo spazio necessario per l'animazione

         In questo modo la sticky NON viene rilasciata
         prima che l'animazione sia completata.
      */

      setStickyOffset(offset);

      setSceneHeight(
        rowHeight + offset + animationDistance
      );
    }

    updateSceneHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateSceneHeight();
    });

    if (gridRef.current) {
      resizeObserver.observe(gridRef.current);
    }

    window.addEventListener("resize", updateSceneHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener(
        "resize",
        updateSceneHeight
      );
    };
  }, []);

  useEffect(() => {
    function updateProgress() {
      const scene = sceneRef.current;
      const grid = gridRef.current;

      if (!scene || !grid) return;

      const rect = scene.getBoundingClientRect();

      /*
         L'animazione inizia quando la scena raggiunge
         esattamente la posizione sticky.

         Quindi NON parte prima che le card abbiano
         raggiunto la posizione corretta sotto la navbar.
      */

      const currentScroll =
        stickyOffset - rect.top;

      const scrollDistance =
        scene.offsetHeight -
        grid.offsetHeight -
        stickyOffset;

      const rawProgress =
        scrollDistance > 0
          ? currentScroll / scrollDistance
          : 0;

      const safeProgress = Math.min(
        Math.max(rawProgress, 0),
        1
      );

      setProgress(safeProgress);
    }

    updateProgress();

    window.addEventListener(
      "scroll",
      updateProgress,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateProgress
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateProgress
      );

      window.removeEventListener(
        "resize",
        updateProgress
      );
    };
  }, [sceneHeight, stickyOffset]);

  return (
    <div
      ref={sceneRef}
      className="projects-row-scene"
      style={{
        "--row-progress": progress,
        height: sceneHeight
          ? `${sceneHeight}px`
          : "auto",
      }}
    >
      <div className="projects-row-sticky">
        <div className="container">
          <div
            ref={gridRef}
            className="projects-row-grid"
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [columns, setColumns] = useState(3);

  const projects = [
    {
      title: "Progetto in arrivo",
      description:
        "Uno spazio dedicato a un progetto personale che mostrerà tecnologie, idee e soluzioni sviluppate.",
      technologies: [
        "React",
        "JavaScript",
        "CSS",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Software & Automation",
      description:
        "Un progetto dedicato allo sviluppo di strumenti software e all'automazione di attività e processi.",
      technologies: [
        "Python",
        "Automation",
        "Git",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Automotive Project",
      description:
        "Un progetto orientato al mondo automotive e all'integrazione tra software, sistemi e tecnologie elettroniche.",
      technologies: [
        "Kotlin",
        "CAN",
        "Software",
      ],
      github: "#",
      demo: "#",
    },
  ];

  useEffect(() => {
    function updateColumns() {
      if (window.innerWidth <= 700) {
        setColumns(1);
      } else if (window.innerWidth <= 1100) {
        setColumns(2);
      } else {
        setColumns(3);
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
      projects.slice(i, i + columns)
    );
  }

  return (
    <section className="projects" id="projects">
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
          Una selezione di progetti personali e
          professionali che rappresentano il mio
          percorso, le tecnologie che utilizzo e la
          mia voglia di sperimentare e creare.
        </p>
      </div>

      <div className="projects-rows">
        {projectRows.map((row, index) => (
          <ProjectRow
            key={`project-row-${index}`}
            projects={row}
          />
        ))}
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