import { useMemo, useState } from "react";
import { FaLock, FaPlus, FaSignOutAlt, FaTrash } from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { buttonBase, buttonVariants } from "../utils/ui";
import { formatCurrency, formatReportDate, getPaymentReports } from "../data/paymentStore";
import {
  addStoredCourse,
  getBaseCourses,
  getStoredCourses,
  removeStoredCourse,
} from "../data/courseCatalog";

const AUTH_KEY = "coding-campuz-admin-auth";
const ADMIN_USERNAME = "vysak";
const ADMIN_PASSWORD = "root";

const initialForm = {
  title: "",
  cardTitle: "",
  courseId: "",
  description: "",
  meta: "",
  image: "",
  duration: "",
  modules: "",
  level: "",
  projects: "",
  certification: "",
  syllabus: "",
  programLabel: "",
  programTag: "",
  rating: "",
  hours: "",
};

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const parseSyllabus = (value) =>
  value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);

export default function Admin() {
  const [isAuthed, setIsAuthed] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(AUTH_KEY) === "true";
  });
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [storedCourses, setStoredCourses] = useState(() => getStoredCourses());
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const [paymentReports, setPaymentReports] = useState(() =>
    getPaymentReports()
  );
  const [filterStart, setFilterStart] = useState("");
  const [filterEnd, setFilterEnd] = useState("");

  const baseCourseIds = useMemo(
    () => new Set(getBaseCourses().map((course) => course.id)),
    []
  );

  const existingIds = useMemo(() => {
    const ids = new Set(baseCourseIds);
    storedCourses.forEach((course) => ids.add(course.id));
    return ids;
  }, [baseCourseIds, storedCourses]);

  const filteredReports = useMemo(() => {
    const sorted = [...paymentReports].sort((a, b) => b.timestamp - a.timestamp);
    return sorted.filter((report) => {
      if (filterStart && report.dateKey < filterStart) return false;
      if (filterEnd && report.dateKey > filterEnd) return false;
      return true;
    });
  }, [paymentReports, filterStart, filterEnd]);

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setLoginError("");

    if (
      loginData.username.trim() === ADMIN_USERNAME &&
      loginData.password === ADMIN_PASSWORD
    ) {
      setIsAuthed(true);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(AUTH_KEY, "true");
      }
      setLoginData({ username: "", password: "" });
      return;
    }

    setLoginError("Invalid credentials. Please try again.");
  };

  const handleLogout = () => {
    setIsAuthed(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(AUTH_KEY);
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCourse = (event) => {
    event.preventDefault();
    setFormError("");
    setFormMessage("");

    const title = formData.title.trim();
    const description = formData.description.trim();
    const image = formData.image.trim();

    if (!title || !description || !image) {
      setFormError("Title, description, and image URL are required.");
      return;
    }

    const baseSlug = slugify(formData.courseId || title);
    const safeBase = baseSlug || "course";
    let uniqueSlug = safeBase;
    let counter = 2;
    while (existingIds.has(uniqueSlug)) {
      uniqueSlug = `${safeBase}-${counter}`;
      counter += 1;
    }

    const modulesValue = formData.modules.trim();
    const modulesNumber = modulesValue ? Number(modulesValue) : undefined;
    const normalizedModules = Number.isFinite(modulesNumber)
      ? modulesNumber
      : undefined;

    const newCourse = {
      id: uniqueSlug,
      title,
      cardTitle: formData.cardTitle.trim() || undefined,
      joinTitle: title,
      description,
      meta: formData.meta.trim() || undefined,
      image,
      detailImage: image,
      duration: formData.duration.trim() || undefined,
      modules: normalizedModules,
      level: formData.level.trim() || undefined,
      projects: formData.projects.trim() || undefined,
      certification: formData.certification.trim() || undefined,
      syllabus: parseSyllabus(formData.syllabus),
      programLabel: formData.programLabel.trim() || undefined,
      programTag: formData.programTag.trim() || undefined,
      rating: formData.rating.trim() || undefined,
      hours: formData.hours.trim() || undefined,
    };

    const updated = addStoredCourse(newCourse);
    setStoredCourses(updated);
    setFormData(initialForm);
    setFormMessage(`Course added. ID: ${uniqueSlug}`);
  };

  const handleRefreshReports = () => {
    setPaymentReports(getPaymentReports());
  };

  const handleRemoveCourse = (courseId) => {
    if (typeof window === "undefined") return;
    const confirmed = window.confirm(
      "Remove this custom course? This cannot be undone."
    );
    if (!confirmed) return;
    const updated = removeStoredCourse(courseId);
    setStoredCourses(updated);
  };

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="admin-page relative z-10">
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col gap-4 rounded-2xl bg-slate-50/70 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                  Admin Console
                </span>
                <h1 className="mt-2 text-3xl font-semibold text-slate-900">
                  Course Manager
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                  Add new courses and update the program cards across the site.
                </p>
              </div>
              {isAuthed ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`${buttonBase} ${buttonVariants.outline} text-sm`}
                >
                  <FaSignOutAlt aria-hidden="true" />
                  Log out
                </button>
              ) : null}
            </div>

            {!isAuthed ? (
              <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                  <h2 className="text-xl font-semibold text-slate-900">
                    Welcome, Admin
                  </h2>
                  <p className="mt-3 text-sm text-slate-600">
                    Sign in to create new course cards for the Programs page and
                    the enrollment form. Added courses are stored locally in this
                    browser.
                  </p>
                  <div className="mt-6 grid gap-4">
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                      Use your admin credentials to access the course editor.
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-600">
                      Tip: New course cards appear instantly on the Programs and
                      Home pages after saving.
                    </div>
                  </div>
                </div>

                <form
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]"
                  onSubmit={handleLogin}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FaLock aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900">
                        Admin Login
                      </h2>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Secure Access
                      </p>
                    </div>
                  </div>

                  {loginError ? (
                    <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                      {loginError}
                    </div>
                  ) : null}

                  <div className="mt-6 grid gap-4">
                    <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Username
                      <input
                        type="text"
                        name="username"
                        value={loginData.username}
                        onChange={handleLoginChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Enter username"
                        required
                      />
                    </label>
                    <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Password
                      <input
                        type="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Enter password"
                        required
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className={`mt-6 w-full ${buttonBase} ${buttonVariants.gradient}`}
                  >
                    Log in
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <form
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]"
                  onSubmit={handleAddCourse}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <FaPlus aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900">
                        Add a New Course
                      </h2>
                      <p className="text-sm text-slate-500">
                        Fill in the essentials and optional detail fields.
                      </p>
                    </div>
                  </div>

                  {formError ? (
                    <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                      {formError}
                    </div>
                  ) : null}
                  {formMessage ? (
                    <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                      {formMessage}
                    </div>
                  ) : null}

                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Course Title *
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleFormChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="e.g. UX Design Fundamentals"
                        required
                      />
                    </label>
                    <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Course Card Title
                      <input
                        type="text"
                        name="cardTitle"
                        value={formData.cardTitle}
                        onChange={handleFormChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Short title for cards"
                      />
                    </label>
                    <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Course ID (Slug)
                      <input
                        type="text"
                        name="courseId"
                        value={formData.courseId}
                        onChange={handleFormChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="auto-generated if empty"
                      />
                    </label>
                    <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Meta (Modules & Duration)
                      <input
                        type="text"
                        name="meta"
                        value={formData.meta}
                        onChange={handleFormChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="e.g. 8 Modules - 4 Months"
                      />
                    </label>
                    <label className="md:col-span-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Description *
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleFormChange}
                        rows={3}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Short summary shown on cards"
                        required
                      />
                    </label>
                    <label className="md:col-span-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Image URL *
                      <input
                        type="text"
                        name="image"
                        value={formData.image}
                        onChange={handleFormChange}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="/assets/images/your-image.jpg"
                        required
                      />
                    </label>
                  </div>

                  <div className="mt-8">
                    <h3 className="admin-section-title text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Course Details (Optional)
                    </h3>
                    <div className="mt-4 grid gap-5 md:grid-cols-2">
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Duration
                        <input
                          type="text"
                          name="duration"
                          value={formData.duration}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. 6 Months"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Modules
                        <input
                          type="number"
                          name="modules"
                          value={formData.modules}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. 8"
                          min="1"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Skill Level
                        <input
                          type="text"
                          name="level"
                          value={formData.level}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="Beginner / Intermediate"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Projects
                        <input
                          type="text"
                          name="projects"
                          value={formData.projects}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. 3 Capstone Projects"
                        />
                      </label>
                      <label className="md:col-span-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Certification
                        <input
                          type="text"
                          name="certification"
                          value={formData.certification}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. Industry-recognized certificate"
                        />
                      </label>
                      <label className="md:col-span-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Syllabus (one per line)
                        <textarea
                          name="syllabus"
                          value={formData.syllabus}
                          onChange={handleFormChange}
                          rows={3}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="Intro to UX\nUser Research\nWireframing"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="admin-section-title text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Carousel Display (Optional)
                    </h3>
                    <div className="mt-4 grid gap-5 md:grid-cols-2">
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Program Label
                        <input
                          type="text"
                          name="programLabel"
                          value={formData.programLabel}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. Design"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Program Tag
                        <input
                          type="text"
                          name="programTag"
                          value={formData.programTag}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="Program"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Rating Badge
                        <input
                          type="text"
                          name="rating"
                          value={formData.rating}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. 4.9 ? or New"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Hours
                        <input
                          type="text"
                          name="hours"
                          value={formData.hours}
                          onChange={handleFormChange}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="e.g. 80 hrs"
                        />
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`mt-8 w-full ${buttonBase} ${buttonVariants.gradient}`}
                  >
                    Save Course
                  </button>
                </form>

                <aside className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                  <h2 className="text-xl font-semibold text-slate-900">
                    Custom Courses
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    These are the courses you added through this admin page.
                  </p>

                  <div className="mt-6 grid gap-4">
                    {storedCourses.length === 0 ? (
                      <div className="rounded-xl bg-slate-50 px-4 py-5 text-sm text-slate-600">
                        No custom courses yet. Add one to see it here.
                      </div>
                    ) : (
                      storedCourses.map((course) => (
                        <div
                          key={course.id}
                          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                {course.cardTitle || course.title}
                              </p>
                              <p className="text-xs text-slate-500">
                                ID: {course.id}
                              </p>
                              <p className="mt-2 text-xs text-slate-600">
                                {course.description}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveCourse(course.id)}
                              className="inline-flex items-center gap-2 rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                            >
                              <FaTrash aria-hidden="true" />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="mt-8 border-t border-slate-200/70 pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-semibold text-slate-900">
                          Payment Reports
                        </h2>
                        <p className="mt-1 text-sm text-slate-600">
                          View every payment by date. Stored locally in this browser.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRefreshReports}
                        className={`${buttonBase} ${buttonVariants.outline} !px-4 !py-2 text-xs`}
                      >
                        Refresh
                      </button>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        From
                        <input
                          type="date"
                          value={filterStart}
                          onChange={(event) => setFilterStart(event.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />
                      </label>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        To
                        <input
                          type="date"
                          value={filterEnd}
                          onChange={(event) => setFilterEnd(event.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />
                      </label>
                    </div>

                    <div className="mt-6 grid gap-4">
                      {filteredReports.length === 0 ? (
                        <div className="rounded-xl bg-slate-50 px-4 py-5 text-sm text-slate-600">
                          No payments found for this date range yet.
                        </div>
                      ) : (
                        filteredReports.map((report) => (
                          <div
                            key={report.id}
                            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="text-sm font-semibold text-slate-900">
                                  {report.name || "Student"} - {report.courseTitle}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {formatReportDate(report.timestamp)}
                                </p>
                              </div>
                              <div className="text-sm font-semibold text-emerald-600">
                                {formatCurrency(report.amount)}
                              </div>
                            </div>
                            <div className="mt-3 grid gap-2 text-xs text-slate-600">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-700">Payment ID:</span>
                                <span>{report.paymentId}</span>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-700">Email:</span>
                                <span>{report.email || "-"}</span>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-700">Contact:</span>
                                <span>{report.contactNumber || "-"}</span>
                                <span className="font-semibold text-slate-700">WhatsApp:</span>
                                <span>{report.whatsappNumber || "-"}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </aside>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
