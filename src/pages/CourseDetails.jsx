import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { buttonBase, buttonVariants } from "../utils/ui";
import { getCourseById } from "../data/courseCatalog";
import { calculateSavings, formatInr } from "../utils/formatInr";
import { FaCheckCircle, FaChevronDown, FaStar } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import PythonFullStackCourse from "./PythonFullStackCourse";
import JavaFullStackCourse from "./JavaFullStackCourse";
import MernStackCourse from "./MernStackCourse";
import ReactFrontendCourse from "./ReactFrontendCourse";
import CloudDevopsCourse from "./CloudDevopsCourse";
import DigitalMarketingCourse from "./DigitalMarketingCourse";
import DataAnalyticsCourse from "./DataAnalyticsCourse";

const syllabusModules = [
  {
    module: "Module 1: Web Development Fundamentals",
    lessons: [
      "Introduction to Web Development",
      "HTML Basics",
      "CSS Layout & Flexbox",
      "Responsive Design",
    ],
  },
  {
    module: "Module 2: JavaScript Fundamentals",
    lessons: [
      "JavaScript Syntax",
      "Functions & Arrays",
      "DOM Manipulation",
      "Async JavaScript",
    ],
  },
  {
    module: "Module 3: React Development",
    lessons: [
      "React Components",
      "State and Props",
      "React Hooks",
      "Building Single Page Apps",
    ],
  },
];

const skillHighlights = [
  "Frontend Development",
  "Backend APIs",
  "Database Design",
  "Authentication",
  "Deployment",
  "Git & Collaboration",
];

const projectExamples = [
  "E-commerce Website",
  "AI Chatbot",
  "Portfolio Website",
  "Machine Learning Model",
];

const reviewExamples = [
  {
    name: "Veena Nair",
    rating: 5,
    feedback: "Well-structured modules and strong mentor guidance throughout.",
  },
  {
    name: "Gokul G",
    rating: 5,
    feedback: "Projects gave me confidence to showcase my skills in interviews.",
  },
  {
    name: "Fathima Shifa",
    rating: 5,
    feedback: "Supportive faculty and a clear learning path.",
  },
];

export default function CourseDetails() {
  useRevealOnScroll();
  const { courseId } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  const [openModule, setOpenModule] = useState(null);
  const course = getCourseById(courseId);
  const feeOriginal = course?.feeOriginal ?? null;
  const feeOffer = course?.feeOffer ?? null;
  const feeToPay =
    Number.isFinite(Number(feeOffer)) && Number(feeOffer) > 0
      ? Number(feeOffer)
      : Number.isFinite(Number(feeOriginal)) && Number(feeOriginal) > 0
        ? Number(feeOriginal)
        : null;
  const formattedPayable = formatInr(feeToPay);
  const formattedOriginal = formatInr(feeOriginal);
  const savings = calculateSavings(feeOriginal, feeOffer);
  if (courseId === "python-full-stack") {
    return <PythonFullStackCourse />;
  }

  if (courseId === "java-full-stack") {
    return <JavaFullStackCourse />;
  }
  if (courseId === "mern-stack") {
    return <MernStackCourse />;
  }
  if (courseId === "react-frontend") {
    return <ReactFrontendCourse />;
  }
  if (courseId === "cloud-devops") {
    return <CloudDevopsCourse />;
  }
  if (courseId === "digital-marketing") {
    return <DigitalMarketingCourse />;
  }
  if (courseId === "data-analytics") {
    return <DataAnalyticsCourse />;
  }
  if (!course) {
    return (
      <>
        <Navbar />
        <main className="relative z-10">
          <section className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Course not found
              </h1>
              <p className="mt-4 text-lg text-slate-600">
                The program you are looking for does not exist. Explore our current
                offerings to find the right track.
              </p>
              <div className="mt-6">
                <Link
                  className={`${buttonBase} ${buttonVariants.gradient} !px-5 !py-2.5 text-sm`}
                  to="/programs"
                >
                  Back to Programs
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const titleParts = course.title.split(" ");
  const titleAccent = titleParts.pop();
  const titleMain = titleParts.join(" ");

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10">
        <section className="bg-white course-details-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div
              className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
              data-reveal
            >
              <div>
                <span className="course-details-kicker">Premium Program</span>
                <h1 className="premium-heading home-testimonial-heading course-details-title">
                  {titleMain && (
                    <span className="course-details-title-main">
                      {titleMain}{" "}
                    </span>
                  )}
                  <span className="home-testimonial-highlight font-serif italic text-blue-600">
                    {titleAccent}
                  </span>
                </h1>
                <p className="course-details-subtitle">{course.description}</p>
                <div className="course-details-stats">
                  <span className="course-details-stat">
                    Duration: {course.duration}
                  </span>
                  <span className="course-details-stat">
                    Modules: {course.modules}
                  </span>
                  <span className="course-details-stat">Level: {course.level}</span>
                </div>
                <div className="course-details-highlights">
                  <div className="course-details-highlight-card">
                    <p className="course-details-highlight-label">Capstone projects</p>
                    <p className="course-details-highlight-value">
                      {course.projects}
                    </p>
                  </div>
                  <div className="course-details-highlight-card">
                    <p className="course-details-highlight-label">Certification</p>
                    <p className="course-details-highlight-value">
                      {course.certification}
                    </p>
                  </div>
                </div>
                <div className="course-details-hero-actions">
                  <Link to="/contact" className={`${buttonBase} ${buttonVariants.gradient} !px-5 !py-2.5 text-sm`}>
                    Talk to our mentors
                  </Link>
                  <a href="#course-curriculum" className={`${buttonBase} ${buttonVariants.outline} !px-5 !py-2.5 text-sm`}>
                    View curriculum
                  </a>
                </div>
              </div>
              <div className="course-details-hero-media">
                <div className="course-details-hero-frame">
                  <img
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
                    decoding="async"
                    className="course-details-hero-image"
                  />
                  <div className="course-details-media-tag">Career-ready</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 course-details-body" id="course-curriculum">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid gap-10 lg:grid-cols-[1.6fr_0.8fr]">
              <div>
                <div className="flex flex-wrap gap-3" role="tablist" data-reveal>
                  {[
                    { id: "overview", label: "Overview" },
                    { id: "curriculum", label: "Curriculum" },
                    { id: "projects", label: "Projects" },
                    { id: "reviews", label: "Reviews" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`${buttonBase} ${
                        activeTab === tab.id
                          ? buttonVariants.gradient
                          : buttonVariants.outline
                      } !px-4 !py-2 text-sm`}
                      aria-selected={activeTab === tab.id}
                      role="tab"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="course-details-panel" data-reveal>
                  {activeTab === "overview" && (
                    <div className="course-details-overview">
                      <p className="course-details-paragraph">{course.description}</p>
                      <div className="course-details-grid">
                        <div className="course-details-card">
                          <p className="course-details-card-label">Course duration</p>
                          <p className="course-details-card-value">
                            {course.duration}
                          </p>
                        </div>
                        <div className="course-details-card">
                          <p className="course-details-card-label">Number of modules</p>
                          <p className="course-details-card-value">
                            {course.modules}
                          </p>
                        </div>
                        <div className="course-details-card">
                          <p className="course-details-card-label">Skill level</p>
                          <p className="course-details-card-value">
                            {course.level}
                          </p>
                        </div>
                        <div className="course-details-card">
                          <p className="course-details-card-label">Certification</p>
                          <p className="course-details-card-value">
                            {course.certification}
                          </p>
                        </div>
                      </div>

                      <div className="course-details-section">
                        <h3 className="course-details-section-title">Core modules</h3>
                        <div className="course-details-module-grid">
                          {course.syllabus.map((item, index) => (
                            <div key={item} className="course-details-module-card">
                              <span className="course-details-module-index">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <p className="course-details-module-text">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="course-details-section">
                        <h3 className="course-details-section-title">Skills you will learn</h3>
                        <div className="course-details-skill-list">
                          {skillHighlights.map((skill) => (
                            <span key={skill} className="course-details-skill-pill">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "curriculum" && (
                    <div className="course-details-curriculum">
                      <p className="course-details-paragraph">
                        Follow a mentor-led roadmap that blends fundamentals with
                        portfolio-ready execution.
                      </p>
                      <div className="course-details-pill-group">
                        {course.syllabus.map((item) => (
                          <span key={item} className="course-details-pill">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="course-details-accordion">
                        {syllabusModules.map((section, idx) => {
                          const isOpen = openModule === idx;
                          return (
                            <div
                              key={section.module}
                              className="course-details-accordion-item"
                            >
                              <button
                                type="button"
                                onClick={() => setOpenModule(isOpen ? null : idx)}
                                className="course-details-accordion-button"
                                aria-expanded={isOpen}
                              >
                                <span>{section.module}</span>
                                <FaChevronDown
                                  className={`course-details-accordion-icon ${
                                    isOpen ? "is-open" : ""
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                              {isOpen && (
                                <div className="course-details-accordion-panel">
                                  {section.lessons.map((lesson) => (
                                    <div key={lesson} className="course-details-lesson">
                                      <FaCheckCircle aria-hidden="true" />
                                      <span>{lesson}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === "projects" && (
                    <div className="course-details-projects">
                      <p className="course-details-paragraph">
                        Build {course.projects} that demonstrate real-world impact
                        and make your portfolio stand out.
                      </p>
                      <div className="course-details-project-grid">
                        {projectExamples.map((project) => (
                          <div key={project} className="course-details-project-card">
                            <p className="course-details-project-title">{project}</p>
                            <p className="course-details-project-copy">
                              Build and showcase this project in your portfolio.
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "reviews" && (
                    <div className="course-details-reviews">
                      <div className="course-details-review-grid">
                        {reviewExamples.map((review) => (
                          <div key={review.name} className="course-details-review-card">
                            <div className="course-details-review-header">
                              <p className="course-details-review-name">{review.name}</p>
                              <div className="course-details-stars" aria-hidden="true">
                                {Array.from({ length: review.rating }).map((_, idx) => (
                                  <FaStar key={`${review.name}-${idx}`} />
                                ))}
                              </div>
                            </div>
                            <p className="course-details-review-copy">
                              {review.feedback}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="course-details-sidebar" data-reveal>
                <div className="course-details-sidebar-card">
                  <h2 className="course-details-sidebar-title">Program Snapshot</h2>
                  <div className="course-details-info-list">
                    <div className="course-details-info-row">
                      <span>Duration</span>
                      <span>{course.duration}</span>
                    </div>
                    <div className="course-details-info-row">
                      <span>Modules</span>
                      <span>{course.modules}</span>
                    </div>
                    <div className="course-details-info-row">
                      <span>Skill level</span>
                      <span>{course.level}</span>
                    </div>
                    <div className="course-details-info-row">
                      <span>Projects</span>
                      <span>{course.projects}</span>
                    </div>
                    <div className="course-details-info-row">
                      <span>Certification</span>
                      <span>{course.certification}</span>
                    </div>
                  </div>
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                        Course Fee
                      </p>
                      {feeOffer && feeOriginal ? (
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                          Offer
                        </span>
                      ) : null}
                    </div>
                    {formattedPayable ? (
                      <>
                        <div className="mt-3 flex flex-wrap items-baseline gap-3">
                          <span className="text-2xl font-semibold text-slate-900">
                            {formattedPayable}
                          </span>
                          {feeOffer && formattedOriginal ? (
                            <span className="text-sm font-semibold text-slate-500 line-through">
                              {formattedOriginal}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs text-emerald-600">
                          {savings
                            ? `You save ${formatInr(savings)} with the current offer.`
                            : "Complete course fee with flexible payment options."}
                        </p>
                      </>
                    ) : (
                      <p className="mt-3 text-sm text-slate-500">
                        Fee details will be shared by our admissions team.
                      </p>
                    )}
                  </div>
                  <div className="course-details-sidebar-actions">
                    <Link to="/contact" className={`${buttonBase} ${buttonVariants.gradient} !px-5 !py-2.5 text-sm`}>
                      Enroll Now
                    </Link>
                    <Link to="/programs" className={`${buttonBase} ${buttonVariants.outline} !px-5 !py-2.5 text-sm`}>
                      Explore other programs
                    </Link>
                  </div>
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




