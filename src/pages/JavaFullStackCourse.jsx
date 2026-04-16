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

const javaSeo = {
  title:
    "Java Full Stack Development Course in Kochi | Internship & Placement Assistance | Coding Campuz",
  description:
    "Join the best Java Full Stack Development course in Kochi at Coding Campuz. Learn Java, Spring Boot, HTML, CSS, JavaScript, and build real-world projects with internship and placement assistance.",
};

const javaWhy = [
  "Industry-focused training curriculum",
  "Learn Java, Spring Boot, HTML, CSS, JavaScript",
  "Hands-on real-world project development",
  "3-month internship support",
  "100% placement assistance",
  "Experienced trainers from the IT industry",
];

const javaTech = [
  {
    title: "Frontend Development",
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
      "Core Java",
      "Advanced Java",
      "Spring Framework",
      "Spring Boot",
      "REST API Development",
    ],
  },
  {
    title: "Database & Tools",
    icon: Database,
    items: ["SQL", "MySQL / PostgreSQL", "Git & GitHub", "Deployment & Hosting"],
  },
];
const javaCurriculum = [
  {
    module: "Module 1: Programming Fundamentals",
    items: [
      "Introduction to Programming",
      "Java Basics",
      "Data Types and Variables",
      "Control Statements",
      "Object-Oriented Programming Concepts",
    ],
  },
  {
    module: "Module 2: Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "JavaScript Basics",
      "DOM Manipulation",
    ],
  },
  {
    module: "Module 3: Backend Development",
    items: [
      "Core Java Programming",
      "Advanced Java",
      "Servlets and JSP",
      "Spring Framework",
      "Spring Boot Development",
    ],
  },
  {
    module: "Module 4: Database Management",
    items: ["SQL Queries", "MySQL / PostgreSQL", "JDBC", "Database Integration"],
  },
  {
    module: "Module 5: API Development",
    items: ["REST API Development", "JSON Data Handling", "API Integration"],
  },
  {
    module: "Module 6: Project Development",
    items: [
      "Full Stack Web Application Development",
      "Deployment",
      "Portfolio Creation",
    ],
  },
];

const javaCareers = [
  "Java Developer",
  "Full Stack Developer",
  "Backend Developer",
  "Web Application Developer",
  "Software Engineer",
];

const javaAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students pursuing computer science, IT, or related fields who want to build strong programming and development skills.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals who want to transition into software development or upgrade their technical expertise.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and an interest in programming can join this course.",
  },
  {
    title: "Entrepreneurs",
    icon: Rocket,
    description:
      "Business owners or startup founders who want to develop and manage their own web applications.",
  },
];

const javaBenefits = [
  "Learn Java programming and full stack development",
  "Build real-world web applications",
  "Develop strong programming and problem-solving skills",
  "Create a professional project portfolio",
  "Increase job opportunities in the IT industry",
  "Gain industry experience through internship programs",
];
const javaFaqs = [
  {
    question: "Who can join the Java Full Stack Development course?",
    answer:
      "Anyone with basic computer knowledge and an interest in programming can join the course. No prior coding experience is required.",
  },
  {
    question: "Is Java full stack development a good career?",
    answer:
      "Yes. Java is one of the most widely used programming languages in the software industry, especially for enterprise applications, banking systems, and large-scale platforms.",
  },
  {
    question: "What is the salary of a Java full stack developer?",
    answer:
      "Entry-level Java developers in India can earn between ?4 LPA and ?9 LPA, depending on skills, projects, and company.",
  },
  {
    question: "Will I build real projects during the course?",
    answer:
      "Yes. Students will work on real-world Java full stack projects, helping them build a strong portfolio for job opportunities.",
  },
  {
    question: "Does Coding Campuz provide placement assistance?",
    answer:
      "Yes. Coding Campuz provides placement support, career guidance, and internship opportunities to help students start their careers in software development.",
  },
];

const javaSnapshot = [
  { label: "Duration", value: "8 Months" },
  { label: "Modules", value: "12" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function JavaFullStackCourse() {
  return (
    <CourseDetailSaaS
      courseId="java-full-stack"
      seo={javaSeo}
      hero={{
        kicker: "Java Full Stack Development Course in Kochi",
        title: "Java Full Stack Development",
        accent: "Course in Kochi",
        tagline: "Become a Professional Java Full Stack Developer",
        paragraphs: [
          "Looking for the best Java Full Stack Development course in Kochi? Coding Campuz offers an industry-focused Java full stack training program designed to help students master both front-end and back-end development.",
          "This course emphasizes practical training with real-world projects, allowing students to gain hands-on experience in building dynamic and scalable web applications using Java technologies.",
          "With expert mentorship, internship support, and placement assistance, Coding Campuz prepares students to become skilled Java Full Stack Developers ready to work in the IT industry.",
        ],
        stats: ["Duration: 8 Months", "12 Modules", "3-Month Internship"],
        image: {
          src: "/assets/images/java.png",
          alt: "Java Full Stack Development Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: javaSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "Java Full Stack Development?",
          items: javaWhy,
        },
        tech: {
          title: "Technologies",
          accent: "You Will Learn",
          items: javaTech,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: javaCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the Java Full Stack Development course, students can apply for roles such as:",
          roles: javaCareers,
          outro:
            "Java full stack developers are among the most in-demand professionals in enterprise software development, especially in large companies and global IT organizations.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: javaAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: javaBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: javaFaqs,
        },
      }}
      anchors={{
        why: "java-why",
        tech: "java-tech",
        curriculum: "java-curriculum",
        career: "java-career",
        audience: "java-audience",
        benefits: "java-benefits",
        faq: "java-faq",
      }}
    />
  );
}
