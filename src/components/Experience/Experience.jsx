import React, { useId, useState } from "react";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import "./Experience.css";

function Job({ job, t }) {
  // Conta solo su telefono: su schermi larghi l'elenco è sempre visibile.
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <article className="job">
      <div>
        <h3>{job.company}</h3>
        <p>
          {t.client}: {job.client}
        </p>
        <p>{job.period}</p>
      </div>

      <div>
        <p className="job-role">{job.role}</p>
        <p className="job-summary">{job.summary}</p>
        <button
          type="button"
          className="job-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={listId}
        >
          {open ? t.less : t.more}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <ul id={listId} className={open ? "open" : undefined}>
          {job.points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Experience({ title, t }) {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">{title}</h2>

        {t.items.map((job) => (
          <ScrollReveal key={job.company}>
            <Job job={job} t={t} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
