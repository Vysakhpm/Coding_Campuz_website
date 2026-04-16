import {
  Briefcase,
  Code,
  Database,
  GraduationCap,
  Rocket,
  Server,
  Sprout,
} from "lucide-react";
import CourseDetailSaaS from "../components/CourseDetailSaaS";

const mernSeo = {
  title:
    "MERN Stack Development Course in Kochi | MongoDB, Express, React, Node | Coding Campuz",
  description:
    "Learn MERN Stack Development in Kochi with Coding Campuz. Master MongoDB, Express.js, React.js, and Node.js while building real-world projects with internship and placement assistance.",
};

const mernWhy = [
  "Industry-relevant curriculum",
  "Learn MongoDB, Express.js, React.js, Node.js",
  "Hands-on real-world projects",
  "3-month internship support",
  "100% placement assistance",
  "Experienced mentors from the IT industry",
];

const mernTech = [
  {
    title: "Frontend Development",
    icon: Code,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap / Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    items: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "Authentication & Authorization",
    ],
  },
  {
    title: "Database & Tools",
    icon: Database,
    items: ["MongoDB", "Mongoose", "Git & GitHub", "Deployment & Hosting"],
  },
];
const mernCurriculum = [
  {
    module: "Module 1: Programming Fundamentals",
    items: [
      "Introduction to Web Development",
      "JavaScript Basics",
      "Variables, Data Types",
      "Control Statements",
      "Functions and ES6 Concepts",
    ],
  },
  {
    module: "Module 2: Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "JavaScript Advanced Concepts",
      "React.js Fundamentals",
      "React Components and Hooks",
    ],
  },
  {
    module: "Module 3: Backend Development",
    items: [
      "Node.js Fundamentals",
      "Express.js Framework",
      "Server-side Programming",
      "Authentication and Authorization",
    ],
  },
  {
    module: "Module 4: Database Management",
    items: ["MongoDB Basics", "CRUD Operations", "Mongoose ODM", "Database Integration"],
  },
  {
    module: "Module 5: API Development",
    items: ["REST API Development", "JSON Data Handling", "API Integration with React"],
  },
  {
    module: "Module 6: Project Development",
    items: [
      "Full Stack MERN Application",
      "Deployment and Hosting",
      "Portfolio Creation",
    ],
  },
];

const mernCareers = [
  "MERN Stack Developer",
  "Full Stack JavaScript Developer",
  "Frontend Developer (React)",
  "Backend Developer (Node.js)",
  "Web Application Developer",
];

const mernAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students pursuing computer science or IT who want to gain practical web development skills.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals looking to transition into web development or upgrade their technical expertise.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and an interest in coding can join this course.",
  },
  {
    title: "Entrepreneurs",
    icon: Rocket,
    description:
      "Startup founders and business owners who want to build and manage their own web applications.",
  },
];

const mernBenefits = [
  "Learn modern JavaScript full stack development",
  "Build real-world web applications",
  "Create a strong developer portfolio",
  "Improve problem-solving and logical thinking",
  "Increase career opportunities in the IT industry",
  "Gain industry exposure through internship programs",
];
const mernFaqs = [
  {
    question: "Who can join the MERN Stack Development course?",
    answer:
      "Anyone with basic computer knowledge and an interest in programming can join. No prior coding experience is required.",
  },
  {
    question: "What is the MERN stack?",
    answer:
      "MERN stands for MongoDB, Express.js, React.js, and Node.js, a powerful JavaScript-based technology stack used to build modern web applications.",
  },
  {
    question: "Is MERN stack development a good career?",
    answer:
      "Yes. MERN stack developers are in high demand because companies prefer developers who can handle both front-end and back-end development.",
  },
  {
    question: "Will I build real projects during the course?",
    answer:
      "Yes. Students will work on real-world MERN stack projects, helping them build a strong portfolio for job applications.",
  },
  {
    question: "Does Coding Campuz provide placement support?",
    answer:
      "Yes. Coding Campuz provides placement assistance, internship opportunities, and career guidance to help students secure jobs in the IT industry.",
  },
];

const mernSnapshot = [
  { label: "Duration", value: "6 Months" },
  { label: "Modules", value: "9" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function MernStackCourse() {
  return (
    <CourseDetailSaaS
      courseId="mern-stack"
      seo={mernSeo}
      hero={{
        kicker: "MERN Stack Development Course in Kochi",
        title: "MERN Stack Development",
        accent: "Course in Kochi",
        tagline: "Become a Professional MERN Stack Developer",
        paragraphs: [
          "Looking for the best MERN Stack Development course in Kochi? Coding Campuz offers a comprehensive MERN Stack training program designed to help students master modern full stack web development using JavaScript technologies.",
          "The MERN stack consists of MongoDB, Express.js, React.js, and Node.js, which together allow developers to build fast, scalable, and dynamic web applications.",
          "At Coding Campuz, students gain hands-on experience through real-world projects, learning how to build complete web applications from front-end user interfaces to back-end servers and databases.",
          "With expert mentorship, internship opportunities, and placement assistance, this course prepares students for successful careers as MERN Stack Developers.",
        ],
        stats: ["Duration: 6 Months", "9 Modules", "3-Month Internship"],
        image: {
          src: "/assets/images/MERN.png",
          alt: "MERN Stack Development Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: mernSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "MERN Stack Development?",
          items: mernWhy,
        },
        tech: {
          title: "Technologies",
          accent: "You Will Learn",
          items: mernTech,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: mernCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the MERN Stack Development course, students can apply for roles such as:",
          roles: mernCareers,
          outro:
            "The MERN stack is one of the most popular technology stacks used by startups and tech companies, offering excellent career opportunities.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: mernAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: mernBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: mernFaqs,
        },
      }}
      anchors={{
        why: "mern-why",
        tech: "mern-tech",
        curriculum: "mern-curriculum",
        career: "mern-career",
        audience: "mern-audience",
        benefits: "mern-benefits",
        faq: "mern-faq",
      }}
    />
  );
}
