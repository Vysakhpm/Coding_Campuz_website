import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { buttonBase, buttonVariants } from "../utils/ui";

export default function Footer() {
  const handleFooterLinkClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  return (
    <footer className="bg-[#0b0f1f] py-16 pb-10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-4 gap-8 max-lg:grid-cols-1">
          <div>
            <h4 className="mb-4 text-lg font-semibold">Coding Campuz</h4>
            <p className="mt-0 text-white/70">
              Premium software training, real projects, and mentorship for
              modern tech careers.
            </p>
            <div className="mt-5 flex items-center gap-3">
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
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick links</h4>
            <div className="grid gap-2">
              <Link
                to="/about"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                About
              </Link>
              <Link
                to="/programs"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                Programs
              </Link>
              <Link
                to="/contact"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Resources</h4>
            <div className="grid gap-2">
              <Link
                to="/gallery"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                Gallery
              </Link>
              <Link
                to="/articles"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                Articles
              </Link>
              <Link
                to="/privacy"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                onClick={handleFooterLinkClick}
                className="text-white/70 hover:text-white"
              >
                Terms
              </Link>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Newsletter</h4>
            <p className="text-white/70">
              Stay updated with new programs, free demos, and events.
            </p>
            <div className="mt-4 grid gap-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-camp-sm border border-white/20 bg-white/10 px-4 py-3.5 text-[0.95rem] text-white placeholder:text-white/60 focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/25"
              />
              <button className={`${buttonBase} ${buttonVariants.gradient}`} type="button">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="mt-10 text-center">
          <small className="text-white/60">
            Copyright 2026 Coding Campuz. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}









