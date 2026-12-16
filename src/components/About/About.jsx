import React from "react";
import foto from "../../assets/images/foto.webp";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import { about, profile } from "../../data/portfolio";
import "./About.css";

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <ScrollReveal>
          <div className="about">
            <img
              src={foto}
              width="720"
              height="900"
              loading="lazy"
              alt={profile.name}
            />

            <div className="about-content">
              <h2>Chi sono</h2>
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}

              <dl>
                {about.details.map(([title, text]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default About;
