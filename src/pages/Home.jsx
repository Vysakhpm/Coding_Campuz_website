import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaCertificate,
  FaFacebook,
  FaHandshake,
  FaInstagram,
  FaLaptopCode,
  FaUserTie,
} from "react-icons/fa";
import { Clock, Mail, MapPin, Phone, User } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import useCountUpOnView from "../hooks/useCountUpOnView";
import { buttonBase, buttonVariants } from "../utils/ui";
import { buildMailtoLink } from "../utils/mailto";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const testimonials = [
  {
    name: "Veena Nair",
    isNew: false,
    quote: `I had an incredible experience at Coding Campus while completing my Python Full Stack course. The curriculum was well-structured, covering everything from front-end technologies like HTML, CSS, and JavaScript to back-end frameworks such as Django. The hands-on approach, real-world projects, and coding challenges helped me gain practical skills and confidence in full-stack development.

The instructors were knowledgeable, patient, and always ready to provide guidance. They explained complex concepts in an easy-to-understand manner, making learning enjoyable. The support from mentors and the collaborative environment with fellow students made the journey even more rewarding.

What stood out the most was the emphasis on industry-relevant skills, career support, and coding best practices. By the end of the course, I felt well-prepared for real-world projects and job opportunities.

I highly recommend Coding Campus to anyone looking to build a solid foundation in Python Full Stack development. It's an excellent place to learn, grow, and kick-start a career in tech!`,
  },
  {
    name: "Fathima Shifa",
    isNew: true,
    quote: "One of the best tech traning institutes in kochi . Satisfied with the classes they provide and also high quality projects they provide.High recommended to everyone if you love tech.",
    delay: "1",
  },
  {
    name: "Devanarayanan",
    isNew: true,
    quote: "Very nice experience from the teaching faculty especially sangeetha maam ..highly recommend",
    delay: "2",
  },
  {
    name: "Gokul G",
    isNew: true,
    quote: `I had a great experience with this coding institution. The curriculum is well-structured and covers both fundamental and advanced concepts, making it suitable for beginners as well as those looking to enhance their skills. The instructors are knowledgeable, approachable, and always willing to help clarify doubts.

One of the standout aspects is the hands-on approach to learning. The institution focuses on real-world projects, which helped me build practical skills and confidence in coding. The learning environment is supportive, and the peer community is also very encouraging.

Additionally, the institution provides good guidance for placements and career development, which is a big advantage for students aiming to enter the tech industry.

Overall, I would highly recommend this institution to anyone looking to start or grow their journey in programming.`,
    delay: "3",
  },
  {
    name: "Aadharsh Jose",
    isNew: false,
    quote: "Good place to do project. Affordable fees structure. Overall good environment",
    delay: "4",
  },
];

const testimonialItems = [...testimonials, ...testimonials];

const cleanQuote = (quote) => quote.replace(/^"|"$/g, "");
const initialsForName = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const normalizeQuote = (quote) => quote.replace(/\s+/g, " ").trim();
const getQuoteExcerpt = (quote, sentences = 2) => {
  const clean = normalizeQuote(quote);
  const parts = clean.match(/[^.!?]+[.!?]+/g);
  if (!parts) return clean;
  const clipped = parts.slice(0, sentences).join(" ").trim();
  return parts.length > sentences ? `${clipped}...` : clipped;
};


export default function Home({ initialSection }) {
  useRevealOnScroll();
  useCountUpOnView();

  useEffect(() => {
    if (!initialSection) return;
    const target = document.getElementById(initialSection);
    if (!target) return;
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    target.scrollIntoView({ behavior });
  }, [initialSection]);

  const handleHomeEnquirySubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: (data.get("name") || "").toString().trim(),
      email: (data.get("email") || "").toString().trim(),
      program: (data.get("program") || "").toString().trim(),
      message: (data.get("message") || "").toString().trim(),
    };
    const subject = payload.name
      ? `New enquiry from ${payload.name}`
      : "New enquiry from website";
    const bodyLines = [
      `Name: ${payload.name || "-"}`,
      `Email: ${payload.email || "-"}`,
      `Program: ${payload.program || "-"}`,
      `Message: ${payload.message || "-"}`,
    ];
    window.location.href = buildMailtoLink({
      subject,
      body: bodyLines.join('\n'),
    });
    form.reset();
  };







  const fieldClass =
    "w-full rounded-camp-sm border border-[rgba(13,13,26,0.12)] bg-white px-4 py-3.5 text-[0.95rem] focus:border-purple/40 focus:outline-none focus:ring-2 focus:ring-purple/20";

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10">
        <Hero />

        <section id="about" className="bg-white pt-10 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 w-full">
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
              <span className="inline-flex items-center justify-center rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                Excellence in Education
              </span>
              <h2 className="mt-5 premium-heading home-testimonial-heading">
                Why Coding Campuz Is The{" "}
                <span className="home-testimonial-highlight font-serif italic text-blue-600">Best Software Training Institute In Kochi</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
                Build job-ready skills through expert mentorship, real projects,
                and a learning journey designed for long-term success.
              </p>
            </div>

            <div className="mt-14 grid gap-10 text-center md:grid-cols-2 lg:grid-cols-4">
              <div className="reveal" data-reveal>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <FaHandshake className="text-2xl text-blue-600" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900">
                  100% Placement Assistance
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Dedicated placement support with strong industry connections.
                </p>
              </div>
              <div className="reveal" data-reveal data-delay="1">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <FaUserTie className="text-2xl text-blue-600" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900">
                  Industry-Expert Trainers
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Learn from certified professionals with real-world experience.
                </p>
              </div>
              <div className="reveal" data-reveal data-delay="2">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <FaLaptopCode className="text-2xl text-blue-600" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900">
                  Real-World Projects
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Build portfolio-grade projects with industry relevance.
                </p>
              </div>
              <div className="reveal" data-reveal data-delay="3">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <FaCertificate className="text-2xl text-blue-600" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900">
                  ISO-Certified Institute
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Quality education delivered through standardized training.
                </p>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <Link
                className={`${buttonBase} ${buttonVariants.gradient}`}
                to="/programs"
              >
                Explore Our Courses
              </Link>
            </div>
          </div>
        </section>

        <Programs />

        <section id="testimonials" className="bg-white pt-16 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="mb-10">
              <h2 className="premium-heading home-testimonial-heading">
                See what others are achieving
                <span className="home-testimonial-highlight font-serif italic text-blue-600">through learning</span>
              </h2>
            </div>
            <div className="testimonial-track overflow-x-hidden overflow-y-visible pb-4">
              <div className="testimonial-marquee flex w-max gap-6">
                {testimonialItems.map((item, index) => {
                const shortQuote = getQuoteExcerpt(item.quote, 2);

                return (
                  <div
                    key={`${item.name}-${index}`}
                    className="reveal w-[280px] shrink-0 snap-start rounded-2xl border border-black/20 bg-white p-6 shadow-sm transition hover:shadow-md"
                    data-reveal
                    data-delay={item.delay}
                    aria-hidden={index >= testimonials.length ? "true" : undefined}
                  >
                    <span className="text-4xl font-semibold leading-none text-black drop-shadow-sm">"</span>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {shortQuote}
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                        {initialsForName(item.name)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {item.reviews} - {item.time}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
            </div>
        </section>


        <section className="pt-6 pb-6">
          <div className="w-full px-4 sm:px-6">
            <div className="grid grid-cols-2 items-center gap-6 rounded-camp-lg bg-[#0b0f1f] p-12 text-white max-lg:grid-cols-1">
              <div>
                <h3 className="text-[clamp(1.8rem,3vw,2.4rem)] text-white">
                  Start with a free demo and map your learning path.
                </h3>
                <p className="text-white/70">
                  Join a premium cohort with live mentoring, structured content,
                  and career support.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link className={`${buttonBase} ${buttonVariants.gradient} px-7 py-2.5 text-[0.9rem]`} to="/programs">
                  See programs
                </Link>
                <Link className={`${buttonBase} ${buttonVariants.gradient} px-7 py-2.5 text-[0.9rem]`} to="/contact">
                  Book a demo
                </Link>
              </div>
            </div>
          </div>
        </section>

        
        <section
          id="contact"
          className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50 pt-6 pb-12"
        >
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="max-w-6xl mx-auto px-6 py-10 md:py-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/40 bg-white/70 p-8 shadow-xl backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10">
                <h3 className="mb-2 text-3xl font-bold text-slate-800">
                  Visit Our Campus
                </h3>
                <p className="mb-8 text-slate-500">
                  Connect with our team and explore a learning space built for
                  hands-on, career-ready training.
                </p>

                <div className="space-y-6">
                  <div className="group flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Location
                      </p>
                      <p className="text-slate-600">
                        Kakkanad, Kochi, Kerala 682037
                      </p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Phone
                      </p>
                      <p className="text-slate-600">(+91) 8129766988</p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Email
                      </p>
                      <p className="text-slate-600">Info@codingcampuz.online</p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Working Hours
                      </p>
                      <p className="text-slate-600">09:00 AM - 6.00 PM</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3 text-[1.2rem]">
                  <a
                    href="https://www.facebook.com/people/Coding-Campuz/61552738178467/?mibextid=ZbWKwL"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-600 hover:shadow-md"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaFacebook />
                  </a>
                  <a
                    href="https://www.instagram.com/stechnologieskochi/?hl=en"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-600 hover:shadow-md"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaInstagram />
                  </a>
                </div>
\n                <img
                  src="/assets/images/g1.jpeg"
                  alt="Campus building"
                  loading="lazy"
                  decoding="async"
                  className="mt-6 h-52 w-full rounded-2xl object-cover shadow-lg"
                />
              </div>

              <div className="rounded-3xl border border-white/40 bg-white/70 p-8 shadow-xl backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10">
                <h3 className="mb-2 text-3xl font-bold text-slate-800">
                  Start Your Coding Journey
                </h3>
                <p className="mb-8 text-slate-500">
                  Share your goals and we will match you with the right program.
                </p>

                <form className="space-y-5" onSubmit={handleHomeEnquirySubmit}>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Full name"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-5 py-3 pl-12 transition-all duration-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email address"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-5 py-3 pl-12 transition-all duration-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    <select
                      name="program"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-5 py-3 pl-12 transition-all duration-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select a program</option>
                      <option value="python">Python Full Stack</option>
                      <option value="java">Java Full Stack</option>
                      <option value="mern">MERN Stack</option>
                      <option value="marketing">Digital Marketing</option>
                    </select>
                  </div>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell us about your goals"
                    className="h-32 w-full rounded-xl border border-slate-200 bg-white/80 px-5 py-3 transition-all duration-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    className={`w-full ${buttonBase} ${buttonVariants.gradient} !py-4`}
                    type="submit"
                  >
                    Submit Inquiry {" "}<span aria-hidden="true">&rarr;</span>
                  </button>
                </form>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
                  <span>Privacy Guaranteed</span>
                  <span>100% Confidential</span>
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}














































