import React from "react";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import { skills } from "../../data/portfolio";
import "./Skills.css";

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Competenze</h2>

        <ScrollReveal>
          <div className="skills-grid">
            {skills.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default Skills;
