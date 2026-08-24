import React from "react";
import "./Contact.css";

function Contact() {
  const contactLinks = {
    email: "mailto:INSERISCI-LA-TUA-EMAIL",
    linkedin: "INSERISCI-IL-TUO-LINK-LINKEDIN",
    github: "INSERISCI-IL-TUO-LINK-GITHUB",
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact-container">
        <div className="contact-content">
          <p className="section-eyebrow">Contatti</p>

          <h2>
            Hai un progetto o
            <br />
            un'opportunità interessante?
            <br />
            <span>Parliamone.</span>
          </h2>

          <p className="contact-description">
            Sono sempre interessato a nuove opportunità, progetti e
            collaborazioni. Se pensi che il mio profilo possa essere adatto,
            sarò felice di sentirti.
          </p>

          <div className="contact-links">
            <a
              href={contactLinks.email}
              className="contact-link contact-link-primary"
            >
              Scrivimi un'email →
            </a>

            <a
              href={contactLinks.linkedin}
              className="contact-link"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href={contactLinks.github}
              className="contact-link"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;