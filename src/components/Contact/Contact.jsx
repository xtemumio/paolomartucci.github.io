import React from "react";
import { profile } from "../../data/portfolio";
import "./Contact.css";

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2>Contatti</h2>
        <p>Scrivimi per un'offerta di lavoro o per una domanda sui progetti.</p>

        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <div className="contact-actions">
          <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="button" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="button" href={`tel:${profile.phone.replaceAll(" ", "")}`}>
            {profile.phone}
          </a>
          <a className="button" href={profile.cv} download="Paolo_Martucci_CV.pdf">
            Scarica il CV
          </a>
        </div>

        <p className="contact-location">{profile.location}</p>
      </div>
    </section>
  );
}

export default Contact;
