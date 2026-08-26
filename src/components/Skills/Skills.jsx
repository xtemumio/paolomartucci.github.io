import React from "react";
import { useEffect, useRef, useState } from "react";
import "./Skills.css";

function Skills() {
  const sceneRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const skills = [
    {
      title: "Kotlin & Android",
      skills: [
        {
          name: "Kotlin",
          featured: true,
        },
        {
          name: "Kotlin Multiplatform",
        },
        {
          name: "Android",
        },
        {
          name: "Android Studio",
        },
        {
          name: "IntelliJ IDEA",
        },
      ],
    },
    {
      title: "Automotive & CAN",
      skills: [
        {
          name: "Reti CAN",
          featured: true,
        },
        {
          name: "Centraline elettroniche",
          featured: true,
        },
        {
          name: "Automotive",
        },
        {
          name: "Integrazione hardware",
        },
      ],
    },
    {
      title: "Python & Qualità",
      skills: [
        {
          name: "Python",
          featured: true,
        },
        {
          name: "Automazione",
        },
        {
          name: "Kotest",
        },
        {
          name: "MockK",
        },
        {
          name: "SonarQube",
        },
      ],
    },
    {
      title: "Tools & Workflow",
      skills: [
        {
          name: "Git",
        },
        {
          name: "GitHub",
        },
        {
          name: "Jira",
        },
        {
          name: "Code Review",
        },
        {
          name: "Agile / Scrum",
        },
      ],
    },
  ];

  useEffect(() => {
    function updateProgress() {
      const scene = sceneRef.current;

      if (!scene) return;

      const rect = scene.getBoundingClientRect();
      const sceneHeight = scene.offsetHeight;
      const viewportHeight = window.innerHeight;

      /*
       * ANIMAZIONE ORIGINALE
       * NON MODIFICATA
       */

      const scrollDistance =
        sceneHeight - viewportHeight;

      const currentScroll = -rect.top;

      const rawProgress =
        scrollDistance > 0
          ? currentScroll / scrollDistance
          : 0;

      setProgress(
        Math.min(
          Math.max(rawProgress, 0),
          1
        )
      );
    }

    updateProgress();

    window.addEventListener(
      "scroll",
      updateProgress,
      {
        passive: true,
      }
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
  }, []);

  return (
    <section
      ref={sceneRef}
      className="skills-scene"
      id="skills"
      style={{
        "--scroll-progress": progress,
      }}
    >
      <div className="skills-sticky">
        <div className="container skills">
          <div className="skills-header">
            <p className="section-eyebrow">
              COMPETENZE
            </p>

            <h2 className="section-title">
              Le tecnologie con cui
              <br />
              lavoro.
            </h2>

            <p className="section-description">
              Competenze maturate nello sviluppo
              software, con un focus particolare
              su Kotlin, settore automotive,
              reti CAN, automazione e qualità
              del codice.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((category, index) => (
              <article
                className="skill-card"
                key={category.title}
                style={{
                  "--card-index": index,
                }}
              >
                <div className="skill-card-inner">

                  {/* ========================================
                     FACCIATA ANTERIORE
                     ======================================== */}

                  <div className="skill-card-face skill-card-front">
                    <h3>{category.title}</h3>

                    <div className="skill-tags">
                      {category.skills.map(
                        (skill) => (
                          <span
                            className={`skill-tag ${
                              skill.featured
                                ? "skill-tag-featured"
                                : ""
                            }`}
                            key={skill.name}
                          >
                            {skill.name}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* ========================================
                     FACCIATA POSTERIORE
                     ======================================== */}

                  <div className="skill-card-face skill-card-back">
                    <div className="skill-card-back-content">
                      <h3>{category.title}</h3>

                      <div className="skill-tags">
                        {category.skills.map(
                          (skill) => (
                            <span
                              className={`skill-tag ${
                                skill.featured
                                  ? "skill-tag-featured"
                                  : ""
                              }`}
                              key={skill.name}
                            >
                              {skill.name}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </article>
            ))}
          </div>

          <p className="skills-scroll-hint">
            Scorri per scoprire le competenze ↓
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;