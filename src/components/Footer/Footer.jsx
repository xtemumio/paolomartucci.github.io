import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="footer-text">
          © {currentYear} Paolo Martucci. Tutti i diritti riservati.
        </p>

        <a href="#home" className="footer-back-to-top">
          Torna su ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;