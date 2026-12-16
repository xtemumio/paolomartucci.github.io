import React from "react";
import { profile } from "../../data/profile";
import "./Footer.css";

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="footer-text">
          © {new Date().getFullYear()} {profile.name}. {t.rights}
        </p>

        <a href="#home" className="footer-back-to-top">
          {t.top} ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
