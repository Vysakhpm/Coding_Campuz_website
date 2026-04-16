import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    if (hash) return;
    const scrollElement = document.scrollingElement || document.documentElement;
    const html = document.documentElement;
    const previousBehavior = html.style.scrollBehavior;

    html.style.scrollBehavior = "auto";
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const scrollToTop = () => {
      scrollElement.scrollTo({ top: 0, left: 0, behavior: "auto" });
      scrollElement.scrollTop = 0;
      scrollElement.scrollLeft = 0;
    };

    scrollToTop();
    const raf1 = requestAnimationFrame(scrollToTop);
    const raf2 = requestAnimationFrame(scrollToTop);
    const rafRestore = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        html.style.scrollBehavior = previousBehavior;
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      cancelAnimationFrame(rafRestore);
      html.style.scrollBehavior = previousBehavior;
    };
  }, [pathname, search, hash]);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={handleScrollToTop}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-blue-700 animate-bounce"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
