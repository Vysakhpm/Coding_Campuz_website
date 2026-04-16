import { useEffect } from "react";

const getReduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const formatNumber = (value) => Number(value || 0).toLocaleString();

export default function useCountUpOnView() {
  useEffect(() => {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return undefined;

    const animateCount = (el) => {
      const target = Number(el.dataset.count || 0);
      const start = 0;
      const duration = 1200;
      const startTime = performance.now();

      const update = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const value = Math.floor(start + (target - start) * progress);
        el.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };

      requestAnimationFrame(update);
    };

    if (getReduceMotion()) {
      counters.forEach((counter) => {
        counter.textContent = formatNumber(counter.dataset.count);
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  }, []);
}
