import { Link } from "react-router-dom";
import { Crown } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import { buttonBase, buttonVariants } from "../utils/ui";



export default function About() {
  useRevealOnScroll();

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10">
                        <section className="about-hero relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
                    <div className="about-hero-bg" aria-hidden="true" />
          <div className="absolute inset-0 z-10 bg-black/20" aria-hidden="true" />
          <div
            className="about-hero-orb about-hero-orb--one absolute z-20 top-0 left-0 h-72 w-72 rounded-full bg-blue-500/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="about-hero-orb about-hero-orb--two absolute z-20 bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/45 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <div
              className="about-hero-card reveal mx-auto max-w-5xl rounded-3xl p-8 text-center md:p-12"
              data-reveal
            >
              <span className="about-hero-pill reveal" data-reveal>
                <Crown className="h-4 w-4 text-blue-100" aria-hidden="true" />
                Premium Tech Training
              </span>
              <h1 className="about-hero-title reveal" data-reveal data-delay="1">
                We are top{" "}
                <span className="about-hero-highlight font-serif italic">Software</span> Training
                Institute
              </h1>
              <div className="about-hero-copy reveal" data-reveal data-delay="2">
                <p className="about-hero-lead">
                  Coding Campuz would like to introduce ourselves as one of the leading
                  development and training companies in Kochi, Kerala. Coding Campuz Offers a
                  Variety of Programs for Your Needs.
                </p>
                <p className="about-hero-body">
                  We serve high quality training and coaching programs for various placements
                  and Hackathons, which help the students in building a highly rewarding career
                  in the industry. We Offer The best Software Training in kochi. Contact Us for
                  Free Demo...
                </p>
              </div>
              <div className="mt-8 flex justify-center reveal" data-reveal data-delay="3">
                <Link
                  to="/contact"
                  className={`${buttonBase} ${buttonVariants.gradient} inline-flex !px-5 !py-2.5 text-sm`}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>


                <section className="bg-slate-50 pt-8 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-2">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div data-reveal>
                <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                  Our Mission
                </span>
                <h2 className="mt-5 premium-heading home-testimonial-heading">
                  Empowering careers with{" "}
                  <span className="home-testimonial-highlight font-serif italic text-blue-600">industry-led</span> learning.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                  We deliver practical, mentor-led training that blends deep fundamentals with
                  real-world projects. Every cohort is built to help learners gain confidence,
                  ship portfolio-ready work, and step into tech roles with clarity.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Hands-On
                    </p>
                    <p className="mt-2 text-base font-semibold text-slate-900">
                      Project-first curriculum
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Mentorship
                    </p>
                    <p className="mt-2 text-base font-semibold text-slate-900">
                      Support from working professionals
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative" data-reveal>
                <div
                  className="pointer-events-none absolute -inset-6 rounded-[32px] bg-gradient-to-br from-blue-200/40 via-indigo-200/20 to-transparent blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-2xl">
                  <img
                    src="/assets/images/g9.jpeg"
                    alt="Students collaborating during a coding session"
                    loading="lazy"
                    decoding="async"
                    className="h-[360px] w-full object-cover md:h-[420px]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-4 text-sm text-slate-700 shadow-lg backdrop-blur">
                    <span className="font-semibold text-slate-900">Premium learning space</span>{" "}
                    designed for focus, collaboration, and growth.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
                <section className="bg-white pt-6 pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-2">
            <div
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50 p-10 text-center shadow-[0_24px_60px_rgba(15,23,42,0.08)] md:p-12"
              data-reveal
            >
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-indigo-200/40 blur-3xl"
                aria-hidden="true"
              />
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-blue-700">
                Ready To Begin
              </span>
              <h2 className="mt-5 premium-heading home-testimonial-heading">
                Ready to start your{" "}
                <span className="home-testimonial-highlight font-serif italic text-blue-600">journey</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
                Explore our programs and find the right track for your goals.
              </p>
                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  className={`${buttonBase} ${buttonVariants.gradient} inline-flex !px-7 !py-3.5 text-base`}
                  to="/contact"
                >
                  Talk to us
                </Link>
                <Link
                  className={`${buttonBase} ${buttonVariants.gradient} inline-flex !px-7 !py-3.5 text-base`}
                  to="/programs"
                >
                  Explore Programs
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




































