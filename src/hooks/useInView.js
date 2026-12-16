import { useEffect, useRef, useState } from "react";

// Diventa true la prima volta che l'elemento entra nello schermo, e resta true.
// Il margine è sullo schermo e non sull'elemento: i blocchi molto alti su telefono
// potrebbero non raggiungere mai una percentuale di sé e restare invisibili.
export function useInView(rootMargin) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
