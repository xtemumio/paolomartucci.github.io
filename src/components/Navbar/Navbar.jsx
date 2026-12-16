import React, { useEffect, useState } from "react";
import { profile } from "../../data/portfolio";
import "./Navbar.css";

const links = [
  ["#projects", "Progetti"],
  ["#experience", "Esperienza"],
  ["#skills", "Competenze"],
  ["#about", "Chi sono"],
  ["#contact", "Contatti"],
];

function Navbar() {
  // Il valore iniziale lo mette lo script in index.html.
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Memoria del browser bloccata: il tema vale solo per questa visita.
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isDark = theme === "dark";

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          {profile.name}
        </a>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-icon navbar-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Chiudi il menu" : "Apri il menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>

          <nav
            id="main-navigation"
            className={`navbar-navigation ${menuOpen ? "open" : ""}`}
            aria-label="Navigazione principale"
          >
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <a href={href} onClick={() => setMenuOpen(false)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="navbar-icon"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Attiva il tema chiaro" : "Attiva il tema scuro"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {isDark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
                </>
              ) : (
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
