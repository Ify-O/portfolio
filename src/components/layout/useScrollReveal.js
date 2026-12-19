import { useEffect } from "react";

/**
 * Fades and slides in every element marked with `data-reveal`
 * as it scrolls into view. Re-runs when the page (path) changes.
 * Does nothing for visitors who prefer reduced motion, and the
 * hidden starting state only applies once this script runs, so
 * content is never lost if JavaScript fails.
 */
export default function useScrollReveal(pathname) {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      return undefined;
    }

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    document
      .querySelectorAll("[data-reveal]:not(.is-visible)")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);
}
