import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import { buttonBase, buttonVariants } from "../utils/ui";
import {
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";
import { getProgramCourses } from "../data/courseCatalog";


export default function Programs() {
  useRevealOnScroll();
  const courses = getProgramCourses();

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="programs-page relative z-10 overflow-hidden">
        <div className="programs-orbit" aria-hidden="true">
          <div className="programs-orbit-ring">
            <span className="orbit-icon orbit-1 text-[#3776ab]">
              <FaPython aria-hidden="true" />
            </span>
            <span className="orbit-icon orbit-2 text-[#61dafb]">
              <FaReact aria-hidden="true" />
            </span>
            <span className="orbit-icon orbit-3 text-[#e34f26]">
              <FaHtml5 aria-hidden="true" />
            </span>
            <span className="orbit-icon orbit-4 text-[#2965f1]">
              <FaCss3Alt aria-hidden="true" />
            </span>
            <span className="orbit-icon orbit-5 text-[#f59e0b]">
              <FaJs aria-hidden="true" />
            </span>
            <span className="orbit-icon orbit-6 text-[#3c873a]">
              <FaNodeJs aria-hidden="true" />
            </span>
            <span className="orbit-icon orbit-7 text-[#f89820]">
              <FaJava aria-hidden="true" />
            </span>
          </div>
        </div>
        <section className="bg-white programs-hero-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="max-w-2xl" data-reveal>
              <span className="programs-hero-kicker">Premium Programs</span>
              <h1 className="premium-heading home-testimonial-heading programs-hero-title">
                Explore modern{" "}
                <span className="home-testimonial-highlight programs-hero-highlight font-serif italic text-blue-600">programs</span>
                built for high-demand tech careers.
              </h1>
              <p className="mt-4 text-lg text-slate-600 programs-hero-subtitle">
                Learn with a{" "}
                <span className="programs-hero-emphasis">premium, project-first</span>
                {" "}
                curriculum designed to help you{" "}
                <span className="programs-hero-emphasis">stand out</span>
                {" "}
                in today's hiring market.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Link to={`/programs/${course.id}`} className="block" key={course.id}>
                  <article
                  className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(15,23,42,0.12)]"
                  data-reveal
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
                    decoding="async"
                    className="h-40 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="space-y-2 p-4">
                    <h3 className="text-[1.02rem] font-semibold tracking-tight text-slate-900 font-['Playfair_Display']">
                      {course.title}
                    </h3>
                    <p className="text-[0.9rem] leading-relaxed text-slate-600">
                      {course.description}
                    </p>
                    <p className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                      {course.meta}
                    </p>
                    <span className="inline-flex items-center text-[0.85rem] font-semibold text-blue-600">
                      View Program <span className="ml-1">&rarr;</span>
                    </span>
                  </div>
                </article>
                </Link>
              ))}
            </div>
          </div>
        </section>


        <section className="bg-white pt-4 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <div className="rounded-xl bg-slate-50 p-10 text-center" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                Ready to take the{" "}
                <span className="home-testimonial-highlight font-serif italic text-blue-600">next step?</span>
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Talk to our mentors and pick the perfect learning track.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className={`${buttonBase} ${buttonVariants.gradient} !px-5 !py-2.5 text-sm`}
                >
                  Talk to our mentors
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}






























