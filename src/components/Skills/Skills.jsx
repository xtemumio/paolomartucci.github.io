import React from "react";
import { useEffect, useRef, useState } from "react";
import "./Skills.css";

function Skills() {
  const sceneRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const skills = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "API REST", "Database"],
    },
    {
      title: "Mobile Development",
      skills: ["Android", "React Native", "Java"],
    },
    {
      title: "Strumenti e Tecnologie",
      skills: ["Git", "GitHub", "VS Code", "Linux"],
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
       * La sezione contiene una scena più alta della viewport.
       * Quando la parte sticky è fissata, lo scroll attraverso
       * la scena diventa il progresso dell'animazione.
       */
      const scrollDistance = sceneHeight - viewportHeight;

      const currentScroll = -rect.top;

      const rawProgress =
        scrollDistance > 0 ? currentScroll / scrollDistance : 0;

      setProgress(Math.min(Math.max(rawProgress, 0), 1));
    }

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      className="skills-scene"
      id="skills"
      style={{ "--scroll-progress": progress }}
    >
      <div className="skills-sticky">
        <div className="container skills">
          <div className="skills-header">
            <p className="section-eyebrow">COMPETENZE</p>

            <h2 className="section-title">
              Le tecnologie con cui lavoro.
            </h2>

            <p className="section-description">
              Nel corso del mio percorso ho acquisito esperienza nello sviluppo
              di applicazioni e nell'utilizzo di diverse tecnologie e strumenti
              software.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((category, index) => (
              <article
                className="skill-card"
                key={category.title}
                style={{ "--card-index": index }}
              >
                <div className="skill-card-inner">
                  {/* FACCIATA ANTERIORE */}
                  <div className="skill-card-face skill-card-front">
                    <h3>{category.title}</h3>

                    <div className="skill-tags">
                      {category.skills.map((skill) => (
                        <span className="skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* FACCIATA POSTERIORE */}
                  <div className="skill-card-face skill-card-back">
                    <span className="skill-card-back-label">
                      PAOLO MARTUCCI
                    </span>

                    <span className="skill-card-back-symbol">
                      PM
                    </span>

                    <span className="skill-card-back-label">
                      SOFTWARE DEVELOPER
                    </span>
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