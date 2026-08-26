import React from "react";
import "./Contact.css";

function ContactIcon({ type }) {
  if (type === "email") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
        />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  if (type === "phone") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M7 3.5h3l1.5 4-2 1.5c1 2.1 2.4 3.5 4.5 4.5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.9 18 6 13.1 6 7.5c0-1.1.9-2 2-2Z" />
      </svg>
    );
  }

  if (type === "location") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle
          cx="12"
          cy="10"
          r="2.5"
        />
      </svg>
    );
  }

  if (type === "license") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
        />
        <circle
          cx="8"
          cy="11"
          r="2"
        />
        <path d="M13 9h5M13 12h5M13 15h3" />
      </svg>
    );
  }

  if (type === "cv") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M14 3v4h4M9 12h6M9 15h6M9 18h4" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="2"
        />
        <path d="M8 10v6M8 7.5v.01M12 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M12 10v6" />
      </svg>
    );
  }

  if (type === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 3a9 9 0 0 0-2.8 17.55c.45.08.62-.2.62-.43v-1.5c-2.52.55-3.05-1.08-3.05-1.08-.41-1.05-1-1.33-1-1.33-.82-.56.06-.55.06-.55.91.07 1.39.94 1.39.94.81 1.38 2.13.98 2.65.75.08-.59.32-.98.58-1.21-2.01-.23-4.13-1-4.13-4.4 0-.97.35-1.76.93-2.38-.09-.23-.4-1.16.09-2.34 0 0 .76-.24 2.48.91a8.6 8.6 0 0 1 4.52 0c1.72-1.15 2.48-.91 2.48-.91.49 1.18.18 2.11.09 2.34.58.62.93 1.41.93 2.38 0 3.41-2.12 4.16-4.14 4.39.33.28.62.83.62 1.67v2.48c0 .24.16.52.63.43A9 9 0 0 0 12 3Z" />
      </svg>
    );
  }

  return null;
}

function Contact() {
  const contactDetails = [
    {
      label: "Email",
      value: "mpaolo025@gmail.com",
      href: "mailto:mpaolo025@gmail.com",
      icon: "email",
    },
    {
      label: "Telefono",
      value: "+39 391 100 9541",
      href: "tel:+393911009541",
      icon: "phone",
    },
    {
      label: "Località",
      value: "San Nicola la Strada (CE), Italia",
      href: null,
      icon: "location",
    },
    {
      label: "Patenti",
      value: "B · A2",
      href: null,
      icon: "license",
    },
  ];

  return (
    <section
      className="contact section"
      id="contact"
    >
      <div className="container contact-container">
        <div className="contact-header">
          <p className="section-eyebrow">
            CONTATTI
          </p>

          <h2>
            Tutti i miei
            <br />
            riferimenti.
          </h2>

          <p className="contact-intro">
            Per informazioni sul mio profilo
            professionale, candidature o contatti
            puoi utilizzare uno dei riferimenti
            riportati qui sotto.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-details">
            {contactDetails.map(
              (detail) => (
                <div
                  className="contact-detail"
                  key={detail.label}
                >
                  <div className="contact-detail-icon">
                    <ContactIcon
                      type={detail.icon}
                    />
                  </div>

                  <div className="contact-detail-info">
                    <span className="contact-detail-label">
                      {detail.label}
                    </span>

                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="contact-detail-value"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="contact-detail-value">
                        {detail.value}
                      </span>
                    )}
                  </div>
                </div>
              )
            )}
          </div>

          <div className="contact-actions">
            <a
              className="contact-button contact-button-primary"
              href="/CV_Paolo_Martucci.pdf"
              download="Paolo_Martucci_CV.pdf"
            >
              <span className="contact-button-icon">
                <ContactIcon type="cv" />
              </span>

              <span className="contact-button-text">
                Scarica il CV
              </span>

              <span className="contact-button-arrow">
                ↓
              </span>
            </a>

            <a
              className="contact-button"
              href="mailto:mpaolo025@gmail.com"
            >
              <span className="contact-button-icon">
                <ContactIcon type="email" />
              </span>

              <span className="contact-button-text">
                Scrivimi un'e-mail
              </span>

              <span className="contact-button-arrow">
                →
              </span>
            </a>

            <a
              className="contact-button"
              href="https://www.linkedin.com/in/paolo-martucci-486a14274/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-button-icon">
                <ContactIcon type="linkedin" />
              </span>

              <span className="contact-button-text">
                LinkedIn
              </span>

              <span className="contact-button-arrow">
                ↗
              </span>
            </a>

            <a
              className="contact-button"
              href="https://github.com/xtemumio"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-button-icon">
                <ContactIcon type="github" />
              </span>

              <span className="contact-button-text">
                GitHub
              </span>

              <span className="contact-button-arrow">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;