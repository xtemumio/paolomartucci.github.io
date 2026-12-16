import React, { useEffect, useState } from "react";

import en from "./data/en";
import it from "./data/it";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const texts = { it, en };

function App() {
  // Il valore iniziale lo mette lo script in index.html.
  const [lang, setLang] = useState(document.documentElement.lang);
  const t = texts[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t]);

  function changeLang(next) {
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // Memoria del browser bloccata: la lingua vale solo per questa visita.
    }
  }

  return (
    <>
      <Navbar t={t.nav} lang={lang} onLangChange={changeLang} />
      <main>
        <Hero t={t.hero} />
        <Projects title={t.nav.projects} garage={t.garage} t={t.projects} />
        <Experience title={t.nav.experience} t={t.experience} />
        <Skills title={t.nav.skills} groups={t.skills} />
        <About title={t.nav.about} t={t.about} />
        <Contact title={t.nav.contact} t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}

export default App;
