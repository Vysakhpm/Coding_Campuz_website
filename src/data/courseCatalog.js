const star = "\u2605";

const STORAGE_KEY = "coding-campuz-admin-courses";

const baseCourses = [
  {
    id: "python-full-stack",
    title: "Python Full Stack Development",
    cardTitle: "Python Full Stack",
    joinTitle: "Python Full Stack Development",
    description: "Build scalable APIs, automation, and production-ready apps.",
    meta: "10 Modules - 7 Months",
    image: "/assets/images/python_new.png",
    detailImage: "/assets/images/python_new.png",
    duration: "7 Months",
    modules: 10,
    level: "Intermediate",
    projects: "5 Capstone Projects",
    certification: "Industry-recognized certificate",
    syllabus: [
      "HTML & CSS Foundations",
      "JavaScript Fundamentals",
      "Python Programming",
      "Django Framework",
      "REST APIs",
      "Database Design",
      "Authentication & Security",
      "Deployment & DevOps",
    ],
    programTag: "Program",
    programLabel: "Full Stack",
    rating: `4.8 ${star}`,
    hours: "120 hrs",
    feeOriginal: 30000,
    feeOffer: 25000,
  },
  {
    id: "java-full-stack",
    title: "Java Full Stack Development",
    cardTitle: "Java Full Stack",
    joinTitle: "Java Full Stack Development",
    description: "Master enterprise apps with Spring and modern UI stacks.",
    meta: "12 Modules - 8 Months",
    image: "/assets/images/java.png",
    detailImage: "/assets/images/java-fullstack-development.jpeg",
    duration: "8 Months",
    modules: 12,
    level: "Intermediate",
    projects: "6 Capstone Projects",
    certification: "Enterprise-ready certificate",
    syllabus: [
      "Java Fundamentals",
      "Spring Boot Essentials",
      "RESTful Services",
      "Microservices Basics",
      "Frontend with React",
      "Database Systems",
      "Testing & QA",
      "Cloud Deployment",
    ],
    programTag: "Program",
    programLabel: "Enterprise",
    rating: "Top Rated",
    hours: "140 hrs",
    feeOriginal: 30000,
    feeOffer: 25000,
  },
  {
    id: "mern-stack",
    title: "MERN Stack Development",
    cardTitle: "MERN Stack",
    joinTitle: "MERN Stack",
    description: "Ship modern JavaScript apps with MongoDB and Node.js.",
    meta: "9 Modules - 6 Months",
    image: "/assets/images/MERN.png",
    detailImage: "/assets/images/MERN.png",
    duration: "6 Months",
    modules: 9,
    level: "Intermediate",
    projects: "4 Capstone Projects",
    certification: "Full stack developer certificate",
    syllabus: [
      "HTML & CSS",
      "JavaScript & ES6+",
      "React Development",
      "State Management",
      "Node.js & Express",
      "MongoDB",
      "API Integration",
      "Project Deployment",
    ],
    programTag: "Program",
    programLabel: "Full Stack",
    rating: `4.7 ${star}`,
    hours: "110 hrs",
    feeOriginal: 25000,
    feeOffer: 20000,
  },
  {
    id: "react-frontend",
    title: "React Frontend",
    cardTitle: "React Frontend",
    joinTitle: "Web Development with React",
    description: "Create component-driven interfaces users love.",
    meta: "8 Modules - 4 Months",
    image: "/assets/images/react.jpg",
    detailImage: "/assets/images/react.jpg",
    duration: "4 Months",
    modules: 8,
    level: "Beginner",
    projects: "3 UI Projects",
    certification: "Frontend developer certificate",
    syllabus: [
      "HTML, CSS & Accessibility",
      "JavaScript Essentials",
      "React Components",
      "Hooks & State",
      "Routing",
      "UI Patterns",
      "Testing",
      "Deployment",
    ],
    programTag: "Program",
    programLabel: "Frontend",
    rating: `4.9 ${star}`,
    hours: "80 hrs",
    feeOriginal: 25000,
    feeOffer: 20000,
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    cardTitle: "Cloud & DevOps",
    joinTitle: "Cloud & DevOps",
    description: "Automate deployments, monitor systems, and scale fast.",
    meta: "7 Modules - 4 Months",
    image: "/assets/images/cloud.png",
    detailImage: "/assets/images/cloud.png",
    duration: "4 Months",
    modules: 7,
    level: "Advanced",
    projects: "3 Infrastructure Projects",
    certification: "Cloud & DevOps certificate",
    syllabus: [
      "Linux & Networking",
      "Cloud Fundamentals",
      "CI/CD Pipelines",
      "Containers & Docker",
      "Monitoring & Logging",
      "Infrastructure as Code",
      "Deployment Strategies",
    ],
    programTag: "Program",
    programLabel: "Cloud",
    rating: "Career Track",
    hours: "100 hrs",
    feeOriginal: null,
    feeOffer: null,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    cardTitle: "Digital Marketing",
    joinTitle: "Digital Marketing",
    description:
      "Delve into DevOps, a methodology combining software development and IT operations, fostering collaboration, automation, and continuous delivery for efficient and reliable software deployment!",
    meta: "6 Modules - 3 Months",
    image: "/assets/images/digitalmarketing.png",
    detailImage: "/assets/images/digitalmarketing.png",
    duration: "3 Months",
    modules: 6,
    level: "Beginner",
    projects: "Live Campaigns",
    certification: "Industry-recognized certificate",
    syllabus: [],
    programTag: "Program",
    programLabel: "Marketing",
    rating: `4.7 ${star}`,
    hours: "90 hrs",
    feeOriginal: null,
    feeOffer: null,
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    cardTitle: "Data & Analytics",
    joinTitle: "Data Analytics",
    description: "Learn SQL, dashboards, and data storytelling workflows.",
    meta: "8 Modules - 5 Months",
    image: "/assets/images/data-analytics.jpg",
    detailImage: "/assets/images/data-analytics.jpg",
    duration: "5 Months",
    modules: 8,
    level: "Beginner",
    projects: "4 Analytics Projects",
    certification: "Data analytics certificate",
    syllabus: [
      "SQL Fundamentals",
      "Data Cleaning",
      "Exploratory Analysis",
      "Visualization",
      "Dashboards",
      "Business Metrics",
      "Reporting",
      "Data Storytelling",
    ],
    programTag: "Program",
    programLabel: "Data",
    rating: `4.6 ${star}`,
    hours: "90 hrs",
    feeOriginal: null,
    feeOffer: null,
  },
];

const joinOnlyCourses = [
  {
    id: "core-python",
    title: "Core Python",
    joinTitle: "Core Python",
    feeOriginal: 15000,
    feeOffer: 10000,
  },
  {
    id: "python-django",
    title: "Python-Django",
    joinTitle: "Python-Django",
    feeOriginal: 25000,
    feeOffer: 20000,
  },
  {
    id: "ui-ux",
    title: "UI/UX",
    joinTitle: "UI/UX",
    feeOriginal: 20000,
    feeOffer: 15000,
  },
  {
    id: "core-java",
    title: "Core Java",
    joinTitle: "Core Java",
    feeOriginal: 15000,
    feeOffer: 10000,
  },
  {
    id: "java-web-development",
    title: "Java with Web Development",
    joinTitle: "Java with Web Development",
    feeOriginal: 25000,
    feeOffer: 20000,
  },
  {
    id: "web-development",
    title: "Web Development",
    joinTitle: "Web Development",
    feeOriginal: 20000,
    feeOffer: 15000,
  },
  {
    id: "c-programming",
    title: "C Programming",
    joinTitle: "C Programming",
    feeOriginal: 8000,
    feeOffer: 5000,
  },
  {
    id: "c-plus-plus",
    title: "C++",
    joinTitle: "C++",
    feeOriginal: 15000,
    feeOffer: 10000,
  },
  {
    id: "r-programming",
    title: "R",
    joinTitle: "R",
    feeOriginal: 15000,
    feeOffer: 10000,
  },
  {
    id: "php-development",
    title: "PHP",
    joinTitle: "PHP",
    feeOriginal: 20000,
    feeOffer: 15000,
  },
];

const safeParse = (value) => {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const normalizeText = (value) => {
  if (typeof value !== "string") return "";
  return value.trim();
};

const normalizeFee = (value) => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const raw = String(value).trim().toLowerCase();
  if (!raw) return null;
  const numeric = Number(raw.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(numeric)) return null;
  return raw.includes("k") ? Math.round(numeric * 1000) : Math.round(numeric);
};

const normalizeStoredCourse = (course) => {
  if (!course || typeof course !== "object") return null;
  const normalized = {
    id: normalizeText(course.id),
    title: normalizeText(course.title),
    cardTitle: normalizeText(course.cardTitle),
    joinTitle: normalizeText(course.joinTitle),
    description: normalizeText(course.description),
    meta: normalizeText(course.meta),
    image: normalizeText(course.image),
    detailImage: normalizeText(course.detailImage),
    duration: normalizeText(course.duration),
    modules: course.modules ?? "",
    level: normalizeText(course.level),
    projects: normalizeText(course.projects),
    certification: normalizeText(course.certification),
    syllabus: Array.isArray(course.syllabus)
      ? course.syllabus.map((item) => normalizeText(item)).filter(Boolean)
      : [],
    programTag: normalizeText(course.programTag),
    programLabel: normalizeText(course.programLabel),
    rating: normalizeText(course.rating),
    hours: normalizeText(course.hours),
    feeOriginal: normalizeFee(course.feeOriginal ?? course.originalFee),
    feeOffer: normalizeFee(course.feeOffer ?? course.offerFee),
  };

  if (!normalized.id || !normalized.title || !normalized.description) {
    return null;
  }

  if (!normalized.cardTitle) {
    normalized.cardTitle = normalized.title;
  }

  if (!normalized.joinTitle) {
    normalized.joinTitle = normalized.title;
  }

  if (!normalized.detailImage) {
    normalized.detailImage = normalized.image;
  }

  return normalized;
};

const readStoredCourses = () => {
  if (typeof window === "undefined") return [];
  const raw = safeParse(window.localStorage.getItem(STORAGE_KEY));
  if (!Array.isArray(raw)) return [];
  return raw.map(normalizeStoredCourse).filter(Boolean);
};

const saveStoredCourses = (courses) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
};

const formatModules = (modules) => {
  if (modules === undefined || modules === null || modules === "") return "";
  const value = String(modules).trim();
  if (!value) return "";
  return value.toLowerCase().includes("module") ? value : `${value} Modules`;
};

const formatDuration = (duration) => {
  if (!duration) return "";
  return String(duration).trim();
};

const buildMeta = (course) => {
  if (course.meta) return course.meta;
  const parts = [];
  const modules = formatModules(course.modules);
  const duration = formatDuration(course.duration);
  if (modules) parts.push(modules);
  if (duration) parts.push(duration);
  return parts.length ? parts.join(" - ") : "Flexible schedule";
};

const buildHours = (course) => {
  if (course.hours) return course.hours;
  if (course.modules) {
    const numeric = Number(String(course.modules).replace(/\D/g, ""));
    if (Number.isFinite(numeric) && numeric > 0) {
      return `${numeric * 10} hrs`;
    }
  }
  return "80 hrs";
};

const mergeCourses = (base, stored) => {
  const courseMap = new Map();
  base.forEach((course) => courseMap.set(course.id, course));
  stored.forEach((course) => courseMap.set(course.id, course));
  return Array.from(courseMap.values());
};

export const getBaseCourses = () => baseCourses;

export const getStoredCourses = () => readStoredCourses();

export const addStoredCourse = (course) => {
  const normalized = normalizeStoredCourse(course);
  if (!normalized) return getStoredCourses();
  const next = [
    ...getStoredCourses().filter((item) => item.id !== normalized.id),
    normalized,
  ];
  saveStoredCourses(next);
  return next;
};

export const removeStoredCourse = (id) => {
  const next = getStoredCourses().filter((course) => course.id !== id);
  saveStoredCourses(next);
  return next;
};

export const clearStoredCourses = () => {
  saveStoredCourses([]);
};

export const getAllCourses = () => mergeCourses(baseCourses, getStoredCourses());

export const getProgramCourses = () =>
  getAllCourses().map((course) => ({
    id: course.id,
    title: course.cardTitle || course.title || "Course",
    description:
      course.description || "Course overview will be updated shortly.",
    meta: buildMeta(course),
    image: course.image || course.detailImage || "/assets/images/logo_new.jpeg",
  }));

export const getCarouselCourses = () =>
  getAllCourses().map((course) => ({
    image: course.image || course.detailImage || "/assets/images/logo_new.jpeg",
    courseId: course.id,
    programTag: course.programTag || "Program",
    programLabel: course.programLabel || "Career Track",
    rating: course.rating || "New",
    title: course.cardTitle || course.title || "Course",
    description:
      course.description || "Course overview will be updated shortly.",
    level: course.level || "Beginner",
    hours: buildHours(course),
  }));

export const getJoinNowCourses = () =>
  mergeCourses([...baseCourses, ...joinOnlyCourses], getStoredCourses()).map(
    (course) => ({
    id: course.id,
    title: course.joinTitle || course.title || course.cardTitle || "Course",
    feeOriginal: course.feeOriginal ?? null,
    feeOffer: course.feeOffer ?? null,
  })
  );

export const getDetailCourses = () =>
  getAllCourses().map((course) => ({
    id: course.id,
    title: course.title || course.cardTitle || "Course",
    description:
      course.description || "Course overview will be updated shortly.",
    duration: formatDuration(course.duration) || "Flexible",
    modules: course.modules || "Flexible",
    level: course.level || "All levels",
    projects: course.projects || "Capstone projects",
    certification: course.certification || "Certificate included",
    image: course.detailImage || course.image || "/assets/images/logo_new.jpeg",
    feeOriginal: course.feeOriginal ?? null,
    feeOffer: course.feeOffer ?? null,
    syllabus:
      course.syllabus && course.syllabus.length > 0
        ? course.syllabus
        : ["Curriculum outline coming soon."],
  }));

export const getCourseById = (courseId) =>
  getDetailCourses().find((course) => course.id === courseId);
