import React from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollReveal from "./components/ScrollReveal/ScrollReveal";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <ScrollReveal>
          <About />
        </ScrollReveal>

        <Skills />

        <ScrollReveal>
          <Experience />
        </ScrollReveal>

        {/* Projects ha una propria animazione cinematografica */}
        <Projects />

        <ScrollReveal>
          <Education />
        </ScrollReveal>

        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}

export default App;