import {
  Atom,
  Briefcase,
  Code,
  GraduationCap,
  Rocket,
  Sprout,
  Wrench,
} from "lucide-react";
import CourseDetailSaaS from "../components/CourseDetailSaaS";

const reactSeo = {
  title:
    "React Frontend Development Course in Kochi | React.js Training with Internship | Coding Campuz",
  description:
    "Join the best React Frontend Development course in Kochi at Coding Campuz. Learn HTML, CSS, JavaScript, React.js, and build modern web applications with internship and placement assistance.",
};

const reactWhy = [
  "Industry-focused training program",
  "Learn HTML, CSS, JavaScript, and React.js",
  "Hands-on real-world projects",
  "Modern UI development techniques",
  "3-month internship support",
  "100% placement assistance",
  "Experienced trainers from the IT industry",
];

const reactTech = [
  {
    title: "Frontend Development",
    icon: Code,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "Bootstrap / Tailwind CSS",
    ],
  },
  {
    title: "React Development",
    icon: Atom,
    items: [
      "React.js Fundamentals",
      "React Components",
      "React Hooks",
      "State Management",
      "React Router",
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    items: ["Git & GitHub", "API Integration", "Deployment & Hosting"],
  },
];
const reactCurriculum = [
  {
    module: "Module 1: Web Development Fundamentals",
    items: [
      "Introduction to Web Development",
      "HTML Basics",
      "CSS Fundamentals",
      "Responsive Web Design",
    ],
  },
  {
    module: "Module 2: JavaScript Programming",
    items: [
      "JavaScript Basics",
      "Variables and Data Types",
      "Functions and Arrays",
      "DOM Manipulation",
      "ES6 Concepts",
    ],
  },
  {
    module: "Module 3: React.js Development",
    items: [
      "Introduction to React.js",
      "React Components",
      "Props and State",
      "React Hooks",
      "React Router",
    ],
  },
  {
    module: "Module 4: API Integration",
    items: ["Working with REST APIs", "Fetch API and Axios", "Dynamic Data Rendering"],
  },
  {
    module: "Module 5: UI Development",
    items: [
      "Modern UI Design",
      "Responsive Layouts",
      "Frontend Performance Optimization",
    ],
  },
  {
    module: "Module 6: Project Development",
    items: [
      "React Web Application Development",
      "Portfolio Project Creation",
      "Deployment",
    ],
  },
];

const reactCareers = [
  "React Developer",
  "Frontend Developer",
  "UI Developer",
  "Web Application Developer",
  "JavaScript Developer",
];

const reactAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students pursuing computer science, IT, or related fields who want to gain frontend development skills.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals looking to transition into frontend development or upgrade their technical knowledge.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and an interest in web development can join.",
  },
  {
    title: "Entrepreneurs",
    icon: Rocket,
    description:
      "Startup founders or business owners who want to build their own web applications.",
  },
];

const reactBenefits = [
  "Learn modern frontend development technologies",
  "Build interactive and responsive web applications",
  "Gain practical experience with React.js projects",
  "Create a professional developer portfolio",
  "Improve problem-solving and coding skills",
  "Increase job opportunities in the IT industry",
];
const reactFaqs = [
  {
    question: "Who can join the React Frontend Development course?",
    answer:
      "Anyone with basic computer knowledge and an interest in web development can join the course. No prior programming experience is required.",
  },
  {
    question: "Is React a good career option?",
    answer:
      "Yes. React.js is one of the most popular frontend technologies used by companies to build modern web applications, making it a highly valuable skill.",
  },
  {
    question: "What is the salary of a React developer?",
    answer:
      "Entry-level React developers in India can earn between ?4 LPA and ?8 LPA, depending on skills and experience.",
  },
  {
    question: "Will I build real projects during the course?",
    answer:
      "Yes. Students will work on real-world React projects that can be included in their professional portfolio.",
  },
  {
    question: "Does Coding Campuz provide placement assistance?",
    answer:
      "Yes. Coding Campuz provides placement support, internship opportunities, and career guidance to help students start their careers in the IT industry.",
  },
];

const reactSnapshot = [
  { label: "Duration", value: "4 Months" },
  { label: "Modules", value: "8" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function ReactFrontendCourse() {
  return (
    <CourseDetailSaaS
      courseId="react-frontend"
      seo={reactSeo}
      hero={{
        kicker: "React Frontend Development Course in Kochi",
        title: "React Frontend Development",
        accent: "Course in Kochi",
        tagline: "Become a Professional React Frontend Developer",
        paragraphs: [
          "Looking for the best React Frontend Development course in Kochi? Coding Campuz offers a comprehensive React.js training program designed to help students build modern, responsive, and interactive web applications.",
          "React.js is one of the most widely used JavaScript libraries for building user interfaces and is used by many top companies worldwide.",
          "In this course, students will learn frontend technologies such as HTML, CSS, JavaScript, and React.js, enabling them to design and develop modern web interfaces.",
          "Through hands-on projects, real-world applications, and expert mentorship, students gain the practical skills needed to start their careers as React Frontend Developers.",
          "Coding Campuz also provides internship opportunities and placement assistance, helping students enter the IT industry with confidence.",
        ],
        stats: ["Duration: 4 Months", "8 Modules", "3-Month Internship"],
        image: {
          src: "/assets/images/react.jpg",
          alt: "React Frontend Development Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: reactSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "React Frontend Development?",
          items: reactWhy,
        },
        tech: {
          title: "Technologies",
          accent: "You Will Learn",
          items: reactTech,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: reactCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the React Frontend Development course, students can apply for roles such as:",
          roles: reactCareers,
          outro:
            "React developers are highly in demand in startups, product companies, and large tech organizations.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: reactAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: reactBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: reactFaqs,
        },
      }}
      anchors={{
        why: "react-why",
        tech: "react-tech",
        curriculum: "react-curriculum",
        career: "react-career",
        audience: "react-audience",
        benefits: "react-benefits",
        faq: "react-faq",
      }}
    />
  );
}
