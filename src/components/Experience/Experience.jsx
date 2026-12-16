import React from "react";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import { experience } from "../../data/portfolio";
import "./Experience.css";

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">Esperienza</h2>

        {experience.map((job) => (
          <ScrollReveal key={job.company}>
            <article className="job">
              <div>
                <h3>{job.company}</h3>
                <p>Cliente: {job.client}</p>
                <p>{job.period}</p>
              </div>

              <div>
                <p className="job-role">{job.role}</p>
                <p className="job-summary">{job.summary}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
