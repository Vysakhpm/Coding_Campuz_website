import {
  Activity,
  Briefcase,
  Cloud,
  GitBranch,
  GraduationCap,
  Settings,
  Sprout,
} from "lucide-react";
import CourseDetailSaaS from "../components/CourseDetailSaaS";

const cloudSeo = {
  title:
    "Cloud & DevOps Course in Kochi | AWS, Docker, Kubernetes Training | Coding Campuz",
  description:
    "Join the best Cloud and DevOps course in Kochi at Coding Campuz. Learn AWS, Docker, Kubernetes, CI/CD, and cloud deployment with real-world projects, internship, and placement assistance.",
};

const cloudWhy = [
  "Industry-focused DevOps curriculum",
  "Learn AWS, Docker, Kubernetes, and CI/CD tools",
  "Hands-on cloud deployment projects",
  "Real-world infrastructure automation training",
  "3-month internship support",
  "100% placement assistance",
  "Experienced industry mentors",
];

const cloudTech = [
  {
    title: "Cloud Platforms",
    icon: Cloud,
    items: [
      "AWS (Amazon Web Services)",
      "Cloud Infrastructure Basics",
      "Cloud Deployment",
    ],
  },
  {
    title: "DevOps Tools",
    icon: Settings,
    items: ["Docker", "Kubernetes", "Jenkins", "CI/CD Pipelines"],
  },
  {
    title: "Version Control & Automation",
    icon: GitBranch,
    items: [
      "Git & GitHub",
      "Infrastructure as Code",
      "Automation Tools",
    ],
  },
  {
    title: "Monitoring & Deployment",
    icon: Activity,
    items: [
      "Cloud Monitoring Tools",
      "Application Deployment",
      "Container Orchestration",
    ],
  },
];
const cloudCurriculum = [
  {
    module: "Module 1: Introduction to Cloud Computing",
    items: [
      "Fundamentals of Cloud Computing",
      "Cloud Service Models (IaaS, PaaS, SaaS)",
      "Introduction to AWS",
    ],
  },
  {
    module: "Module 2: Linux Fundamentals",
    items: ["Linux Basics", "Command Line Operations", "File System Management"],
  },
  {
    module: "Module 3: Version Control",
    items: ["Git Fundamentals", "GitHub Repositories", "Branching and Collaboration"],
  },
  {
    module: "Module 4: Docker & Containerization",
    items: [
      "Docker Fundamentals",
      "Container Creation",
      "Docker Images",
      "Container Deployment",
    ],
  },
  {
    module: "Module 5: Kubernetes",
    items: [
      "Kubernetes Basics",
      "Container Orchestration",
      "Cluster Management",
      "Scaling Applications",
    ],
  },
  {
    module: "Module 6: CI/CD Pipelines",
    items: [
      "Continuous Integration",
      "Continuous Deployment",
      "Jenkins Automation",
      "DevOps Workflow",
    ],
  },
  {
    module: "Module 7: Cloud Deployment",
    items: ["AWS EC2", "S3 Storage", "Cloud Deployment Strategies"],
  },
  {
    module: "Module 8: Project Development",
    items: ["DevOps Project", "Cloud Infrastructure Deployment", "Portfolio Creation"],
  },
];

const cloudCareers = [
  "DevOps Engineer",
  "Cloud Engineer",
  "Site Reliability Engineer",
  "Cloud Infrastructure Engineer",
  "Cloud Administrator",
];

const cloudAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students pursuing computer science, IT, or related fields who want to specialize in cloud computing.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals looking to transition into DevOps or cloud engineering roles.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and interest in cloud technologies.",
  },
  {
    title: "Developers",
    icon: Briefcase,
    description:
      "Software developers who want to learn deployment, automation, and infrastructure management.",
  },
];

const cloudBenefits = [
  "Learn modern cloud computing technologies",
  "Gain expertise in DevOps tools and practices",
  "Build real-world cloud deployment projects",
  "Improve automation and infrastructure management skills",
  "Create a professional DevOps portfolio",
  "Increase job opportunities in the IT industry",
];
const cloudFaqs = [
  {
    question: "Who can join the Cloud & DevOps course?",
    answer:
      "Anyone with basic computer knowledge and an interest in cloud technologies can join. Prior programming knowledge is helpful but not mandatory.",
  },
  {
    question: "What is DevOps?",
    answer:
      "DevOps is a set of practices that combines software development and IT operations to automate and improve the software development lifecycle.",
  },
  {
    question: "Is Cloud and DevOps a good career?",
    answer:
      "Yes. Cloud computing and DevOps engineers are in high demand as companies increasingly move their applications to the cloud.",
  },
  {
    question: "What is the salary of a DevOps engineer?",
    answer:
      "Entry-level DevOps engineers in India can earn between ?5 LPA and ?10 LPA, depending on skills and experience.",
  },
  {
    question: "Will I work on real projects during the course?",
    answer:
      "Yes. Students will build real-world cloud and DevOps projects, helping them gain practical experience and improve job prospects.",
  },
  {
    question: "Does Coding Campuz provide placement assistance?",
    answer:
      "Yes. Coding Campuz provides placement support, internship opportunities, and career guidance to help students start their careers in cloud computing and DevOps.",
  },
];

const cloudSnapshot = [
  { label: "Duration", value: "4 Months" },
  { label: "Modules", value: "7" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function CloudDevopsCourse() {
  return (
    <CourseDetailSaaS
      courseId="cloud-devops"
      seo={cloudSeo}
      hero={{
        kicker: "Cloud & DevOps Course in Kochi",
        title: "Cloud & DevOps",
        accent: "Course in Kochi",
        tagline: "Become a Professional Cloud & DevOps Engineer",
        paragraphs: [
          "Looking for the best Cloud & DevOps training course in Kochi? Coding Campuz offers a comprehensive Cloud and DevOps training program designed to help students learn modern cloud technologies and DevOps practices used by leading IT companies.",
          "Cloud computing and DevOps are essential technologies that help organizations build, deploy, and manage applications faster and more efficiently.",
          "In this course, students will learn cloud platforms like AWS, containerization tools like Docker, orchestration using Kubernetes, and automation with CI/CD pipelines.",
          "Through hands-on training and real-world projects, Coding Campuz helps students gain practical skills needed to start their careers as Cloud Engineers or DevOps Engineers.",
          "Coding Campuz also provides internship opportunities and placement assistance, helping students secure jobs in the cloud computing and DevOps domain.",
        ],
        stats: ["Duration: 4 Months", "7 Modules", "3-Month Internship"],
        image: {
          src: "/assets/images/cloud.png",
          alt: "Cloud & DevOps Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: cloudSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "Cloud & DevOps Training?",
          items: cloudWhy,
        },
        tech: {
          title: "Technologies",
          accent: "You Will Learn",
          items: cloudTech,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: cloudCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the Cloud & DevOps course, students can apply for roles such as:",
          roles: cloudCareers,
          outro:
            "Cloud and DevOps professionals are among the most in-demand roles in modern IT infrastructure and software development.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: cloudAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: cloudBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: cloudFaqs,
        },
      }}
      anchors={{
        why: "cloud-why",
        tech: "cloud-tech",
        curriculum: "cloud-curriculum",
        career: "cloud-career",
        audience: "cloud-audience",
        benefits: "cloud-benefits",
        faq: "cloud-faq",
      }}
    />
  );
}
