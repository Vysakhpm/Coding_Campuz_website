import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { buttonBase, buttonVariants } from "../utils/ui";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const handleNavLinkClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="relative mx-auto flex w-full max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/" aria-label="Coding Campuz home" className="flex items-center">
          <img
            className="h-[78px] w-auto object-contain sm:h-[84px] lg:h-[100px]"
            src="/assets/images/logo_new.jpeg"
            alt="Coding Campuz Logo" loading="lazy" decoding="async"
          />
        </Link>
        
        <nav
          id="primary-navigation"
          ref={menuRef}
          className={`flex flex-1 items-center justify-center gap-8 text-sm font-semibold transition-all duration-200 max-lg:absolute max-lg:left-4 max-lg:right-4 max-lg:top-full max-lg:flex-none max-lg:flex-col max-lg:items-start max-lg:justify-start max-lg:gap-4 max-lg:rounded-2xl max-lg:border max-lg:border-slate-200/80 max-lg:bg-white/95 max-lg:p-4 max-lg:shadow-[0_18px_40px_rgba(15,23,42,0.12)] max-lg:backdrop-blur ${
            menuOpen
              ? "max-lg:opacity-100 max-lg:translate-y-0 max-lg:pointer-events-auto"
              : "max-lg:opacity-0 max-lg:-translate-y-2 max-lg:pointer-events-none"
          }`}
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={handleNavLinkClick}
                className={`transition-colors duration-200 ${
                  isActive ? "text-black" : "text-black hover:text-black"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="flex w-full flex-col gap-3 pt-2 sm:hidden">
            <Link
              className={`${buttonBase} ${buttonVariants.gradient} w-full justify-center text-sm`}
              to="/join-now"
              onClick={handleNavLinkClick}
            >
              Enroll now
            </Link>
            <Link
              className={`${buttonBase} ${buttonVariants.gradient} w-full justify-center text-sm`}
              to="/contact"
              onClick={handleNavLinkClick}
            >
              Talk to us
            </Link>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/people/Coding-Campuz/61552738178467/?mibextid=ZbWKwL"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f53ff] text-[0.95rem] !text-white shadow-[0_8px_18px_rgba(31,83,255,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1b45d9]"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebook className="text-white" />
              </a>
              <a
                href="https://www.instagram.com/stechnologieskochi/?hl=en"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f53ff] text-[0.95rem] !text-white shadow-[0_8px_18px_rgba(31,83,255,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1b45d9]"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram className="text-white" />
              </a>
            </div>
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <Link
            className={`${buttonBase} ${buttonVariants.gradient} hidden sm:inline-flex !px-5 !py-2.5 text-sm`}
            to="/join-now"
            onClick={handleNavLinkClick}
          >
            Enroll now
          </Link>
          <Link
            className={`${buttonBase} ${buttonVariants.gradient} hidden sm:inline-flex !px-5 !py-2.5 text-sm`}
            to="/contact"
            onClick={handleNavLinkClick}
          >
            Talk to us
          </Link>

          <div className="hidden sm:flex items-center gap-3 text-[1.1rem]">
            <a
              href="https://www.facebook.com/people/Coding-Campuz/61552738178467/?mibextid=ZbWKwL"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f53ff] text-[1.05rem] !text-white shadow-[0_8px_18px_rgba(31,83,255,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1b45d9]"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook className="text-white" />
            </a>
            <a
              href="https://www.instagram.com/stechnologieskochi/?hl=en"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f53ff] text-[1.05rem] !text-white shadow-[0_8px_18px_rgba(31,83,255,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1b45d9]"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram className="text-white" />
            </a>
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-label="Open navigation menu"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:shadow-md lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 7h10" />
              <path d="M4 12h16" />
              <path d="M10 17h10" />
            </svg>
          </button>

          
        </div>
      </div>
    </header>
  );
}









