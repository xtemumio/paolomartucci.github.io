import React from "react";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import "./Skills.css";

function Skills({ title, groups }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">{title}</h2>

        <ScrollReveal>
          <div className="skills-grid">
            {groups.map((group, index) => (
              <div key={index}>
                <h3>{group.title}</h3>
                <ul>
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
