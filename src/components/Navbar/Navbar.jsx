import React, { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import "./Navbar.css";

const sections = ["projects", "experience", "skills", "about", "contact"];

function Navbar({ t, lang, onLangChange }) {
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
  const isItalian = lang === "it";

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          {profile.name}
        </a>

        <div className="navbar-actions">
          <nav
            id="main-navigation"
            className={`navbar-navigation ${menuOpen ? "open" : ""}`}
            aria-label={t.label}
          >
            <ul>
              {sections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setMenuOpen(false)}>
                    {t[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="navbar-lang"
            lang={isItalian ? "en" : "it"}
            onClick={() => onLangChange(isItalian ? "en" : "it")}
            aria-label={isItalian ? "EN, switch to English" : "IT, passa all'italiano"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.600 18.400 12 21c-2.600-2.600-3.800-5.600-3.800-9S9.400 5.600 12 3Z" />
            </svg>
            {isItalian ? "EN" : "IT"}
          </button>

          <button
            type="button"
            className="navbar-icon"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? t.lightTheme : t.darkTheme}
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

          <button
            type="button"
            className="navbar-icon navbar-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
