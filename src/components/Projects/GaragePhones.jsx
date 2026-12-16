import React from "react";
import pieni from "../../assets/images/garage-pieni.webp";
import spese from "../../assets/images/garage-spese.webp";
import scadenze from "../../assets/images/garage-scadenze.webp";

const images = [pieni, spese, scadenze];

// Solo su telefono, al posto della schermata desktop che lì sarebbe illeggibile.
function GaragePhones({ t }) {
  return (
    <ul className="garage-phones" aria-label={t.gallery} tabIndex={0}>
      {images.map((src, index) => (
        <li key={src}>
          <div className="phone">
            <img src={src} width="620" height="1342" loading="lazy" alt="" />
          </div>
          <p>{t.screens[index]}</p>
        </li>
      ))}
    </ul>
  );
}

export default GaragePhones;
