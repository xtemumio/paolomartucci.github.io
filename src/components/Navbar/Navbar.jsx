import React, { useEffect, useState } from "react";
import "./Navbar.css";

function LinkedinIcon() {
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

function Navbar() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      return savedTheme;
    }

    // Night mode come default.
    return "dark";
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light"
        ? "dark"
        : "light"
    );
  }

  function toggleMenu() {
    setMenuOpen(
      (currentState) => !currentState
    );
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className={`navbar ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="navbar-container">
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
        >
          Paolo Martucci
        </a>

        <div className="navbar-right">
          <nav
            id="main-navigation"
            className={`navbar-navigation ${
              menuOpen ? "open" : ""
            }`}
            aria-label="Navigazione principale"
          >
            <ul className="navbar-links">
              <li>
                <a
                  href="#home"
                  onClick={closeMenu}
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  onClick={closeMenu}
                >
                  Chi sono
                </a>
              </li>

              <li>
                <a
                  href="#skills"
                  onClick={closeMenu}
                >
                  Competenze
                </a>
              </li>

              <li>
                <a
                  href="#experience"
                  onClick={closeMenu}
                >
                  Esperienza
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  onClick={closeMenu}
                >
                  Progetti
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  onClick={closeMenu}
                >
                  Contatti
                </a>
              </li>
            </ul>
          </nav>

          {/* ========================================
             LINK PROFESSIONALI
             ======================================== */}

          <div className="navbar-professional-links">
            <a
              href="https://www.linkedin.com/in/paolo-martucci-486a14274/"
              target="_blank"
              rel="noreferrer"
              className="navbar-linkedin"
              aria-label="Profilo LinkedIn"
              title="LinkedIn"
            >
              <LinkedinIcon />
            </a>

            <a
              href="/CV_Paolo_Martucci.pdf"
              download="Paolo_Martucci_CV.pdf"
              className="navbar-cv"
            >
              CV
              <span>↓</span>
            </a>
          </div>

          {/* ========================================
             DAY / NIGHT TOGGLE
             ======================================== */}

          <button
            type="button"
            className={`theme-toggle ${
              theme === "dark"
                ? "theme-toggle-dark"
                : "theme-toggle-light"
            }`}
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Attiva modalità giorno"
                : "Attiva modalità notte"
            }
            aria-pressed={theme === "dark"}
          >
            <span className="theme-icon theme-icon-day">
              ☀
            </span>

            <span className="theme-icon theme-icon-night">
              ☾
            </span>

            <span className="theme-thumb">
              <span className="theme-thumb-icon">
                {theme === "dark" ? "☾" : "☀"}
              </span>
            </span>
          </button>

          {/* ========================================
             HAMBURGER
             ======================================== */}

          <button
            type="button"
            className={`menu-toggle ${
              menuOpen ? "active" : ""
            }`}
            onClick={toggleMenu}
            aria-label={
              menuOpen
                ? "Chiudi menu"
                : "Apri menu"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;