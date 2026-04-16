import { Briefcase, Code, Database, GraduationCap, Rocket, Server, Sprout } from "lucide-react";
import CourseDetailSaaS from "../components/CourseDetailSaaS";

const pythonSeo = {
  title:
    "Python Full Stack Development Course in Kochi | Placement Assistance | Coding Campuz",
  description:
    "Learn Python Full Stack Development in Kochi with Coding Campuz. Master Python, Django, HTML, CSS, JavaScript, and build real-world projects with 100% placement assistance and internship support.",
};

const pythonWhy = [
  "Industry-oriented curriculum",
  "Learn Python, Django, HTML, CSS, JavaScript",
  "Real-world projects and portfolio building",
  "3-month internship support",
  "100% placement assistance",
  "Experienced mentors from the IT industry",
];

const pythonTech = [
  {
    title: "Front-end Development",
    icon: Code,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    items: [
      "Python Programming",
      "Django Framework",
      "Flask Framework",
      "REST API Development",
    ],
  },
  {
    title: "Database & Tools",
    icon: Database,
    items: ["SQL", "PostgreSQL", "Git & GitHub", "Deployment & Hosting"],
  },
];
const pythonCurriculum = [
  {
    module: "Module 1: Programming Fundamentals",
    items: [
      "Introduction to Programming",
      "Python Basics",
      "Data Types and Variables",
      "Control Statements",
      "Functions and Modules",
    ],
  },
  {
    module: "Module 2: Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "JavaScript Fundamentals",
      "DOM Manipulation",
    ],
  },
  {
    module: "Module 3: Backend Development",
    items: [
      "Python Advanced Concepts",
      "Django Framework",
      "Flask Framework",
      "Authentication Systems",
    ],
  },
  {
    module: "Module 4: Database Management",
    items: ["SQL Queries", "PostgreSQL Database", "ORM Concepts"],
  },
  {
    module: "Module 5: API Development",
    items: ["REST APIs", "JSON", "API Integration"],
  },
  {
    module: "Module 6: Project Development",
    items: ["Full Stack Web Application", "Deployment", "Portfolio Creation"],
  },
];

const pythonCareers = [
  "Python Developer",
  "Full Stack Developer",
  "Backend Developer",
  "Web Application Developer",
  "Software Developer",
];

const pythonAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students pursuing computer science or IT who want to build strong development skills.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals looking to switch careers into the software development field.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and interest in programming.",
  },
  {
    title: "Entrepreneurs",
    icon: Rocket,
    description:
      "Business owners who want to develop their own web applications.",
  },
];

const pythonBenefits = [
  "Build real-world web applications",
  "Gain strong programming skills",
  "Create a professional developer portfolio",
  "Improve logical thinking and problem-solving skills",
  "Increase job opportunities in the software industry",
  "Become industry-ready with internship experience",
];
const pythonFaqs = [
  {
    question: "Who can join the Python Full Stack Development course?",
    answer:
      "Anyone with basic computer knowledge and an interest in programming can join the course. No prior coding experience is required.",
  },
  {
    question: "Is Python full stack development a good career in 2026?",
    answer:
      "Yes. Python full stack development is one of the most in-demand skills in the IT industry. Many companies use Python frameworks like Django and Flask for building web applications.",
  },
  {
    question: "What is the salary of a Python full stack developer?",
    answer:
      "Entry-level Python developers in India typically earn between ?4 LPA to ?8 LPA, depending on skills and experience.",
  },
  {
    question: "Will I work on real projects during the course?",
    answer:
      "Yes. Students will build real-world projects and full-stack web applications to strengthen their portfolio and improve employability.",
  },
  {
    question: "Does Coding Campuz provide placement support?",
    answer:
      "Yes. Coding Campuz provides 100% placement assistance and internship opportunities to help students start their careers in the IT industry.",
  },
];

const pythonSnapshot = [
  { label: "Duration", value: "7 Months" },
  { label: "Modules", value: "10" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function PythonFullStackCourse() {
  return (
    <CourseDetailSaaS
      courseId="python-full-stack"
      seo={pythonSeo}
      hero={{
        kicker: "Python Full Stack Development Course in Kochi",
        title: "Python Full Stack Development",
        accent: "Course in Kochi",
        tagline: "Become a Professional Python Full Stack Developer",
        paragraphs: [
          "Looking for the best Python Full Stack Development course in Kochi? Coding Campuz offers an industry-oriented training program designed to help students learn both front-end and back-end web development using Python.",
          "This course focuses on hands-on learning and real-world project development, ensuring students gain practical experience in building complete web applications.",
          "With expert mentorship, internship opportunities, and placement assistance, Coding Campuz prepares students for successful careers in the software development industry.",
        ],
        stats: ["Duration: 7 Months", "10 Modules", "3-Month Internship"],
        image: {
          src: "/assets/images/python_new.png",
          alt: "Python Full Stack Development Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: pythonSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "Python Full Stack Development?",
          items: pythonWhy,
        },
        tech: {
          title: "Technologies",
          accent: "You Will Learn",
          items: pythonTech,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: pythonCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the course, students can apply for roles such as:",
          roles: pythonCareers,
          outro:
            "Python full stack developers are among the most in-demand professionals in the IT industry, offering excellent career growth opportunities.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: pythonAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: pythonBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: pythonFaqs,
        },
      }}
      anchors={{
        why: "python-why",
        tech: "python-tech",
        curriculum: "python-curriculum",
        career: "python-career",
        audience: "python-audience",
        benefits: "python-benefits",
        faq: "python-faq",
      }}
    />
  );
}
