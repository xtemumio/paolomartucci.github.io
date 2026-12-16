import React, { useEffect, useRef, useState } from "react";
import "./ScrollReveal.css";

function ScrollReveal({ children }) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // Margine in pixel e non una percentuale dell'elemento: i blocchi molto alti
    // su telefono potrebbero non raggiungerla mai e restare invisibili.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${isVisible ? "scroll-reveal-visible" : ""}`}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
