import React from "react";
import { useInView } from "../../hooks/useInView";
import "./ScrollReveal.css";

function ScrollReveal({ children }) {
  const [ref, inView] = useInView("0px 0px -80px 0px");

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${inView ? "scroll-reveal-visible" : ""}`}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
