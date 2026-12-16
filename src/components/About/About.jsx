import React from "react";
import foto from "../../assets/images/foto.webp";
import { profile } from "../../data/profile";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import "./About.css";

function About({ title, t }) {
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

            <h2>{title}</h2>

            <div className="about-content">
              {t.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}

              <dl>
                {t.details.map((detail, index) => (
                  <div key={index}>
                    <dt>{detail.title}</dt>
                    <dd>{detail.text}</dd>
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
