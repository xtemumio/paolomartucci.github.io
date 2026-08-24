import React, { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }

  function toggleMenu() {
    setMenuOpen((currentState) => !currentState);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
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
              className={`navbar-navigation ${menuOpen ? "open" : ""}`}
              aria-label="Navigazione principale"
            >
            <ul className="navbar-links">
              <li>
                <a href="#home" onClick={closeMenu}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={closeMenu}>
                  Chi sono
                </a>
              </li>
              <li>
                <a href="#skills" onClick={closeMenu}>
                  Competenze
                </a>
              </li>
              <li>
                <a href="#experience" onClick={closeMenu}>
                  Esperienza
                </a>
              </li>
              <li>
                <a href="#projects" onClick={closeMenu}>
                  Progetti
                </a>
              </li>
              <li>
                <a href="#contact" onClick={closeMenu}>
                  Contatti
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Attiva modalità scura"
                : "Attiva modalità chiara"
            }
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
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