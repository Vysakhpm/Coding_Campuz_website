import { useEffect } from "react";

const getReduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function useRevealOnScroll() {
  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    if (!revealItems.length) return undefined;

    if (getReduceMotion()) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach((item) => {
      const delay = item.getAttribute("data-delay");
      if (delay) {
        item.style.transitionDelay = `${Number(delay) * 0.08}s`;
      }
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);
}
