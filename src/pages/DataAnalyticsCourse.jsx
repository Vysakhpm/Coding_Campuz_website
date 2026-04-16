import {
  BarChart3,
  Briefcase,
  Code,
  Database,
  FileSpreadsheet,
  GraduationCap,
  PieChart,
  Rocket,
  Sprout,
} from "lucide-react";
import CourseDetailSaaS from "../components/CourseDetailSaaS";

const dataSeo = {
  title:
    "Data Analytics Course in Kochi | Data Analysis Training with Internship | Coding Campuz",
  description:
    "Join the best Data Analytics course in Kochi at Coding Campuz. Learn Python, SQL, Excel, Power BI, and data visualization with real-world projects, internship, and placement assistance.",
};

const dataWhy = [
  "Industry-focused analytics curriculum",
  "Learn Python, SQL, Excel, and Power BI",
  "Hands-on real-world analytics projects",
  "Data visualization and reporting training",
  "3-month internship support",
  "100% placement assistance",
  "Experienced mentors from the IT industry",
];

const dataSkills = [
  {
    title: "Data Analysis",
    icon: BarChart3,
    items: [
      "Data Cleaning and Preparation",
      "Data Exploration Techniques",
      "Statistical Analysis Basics",
      "Data Interpretation",
    ],
  },
  {
    title: "Programming for Analytics",
    icon: Code,
    items: [
      "Python for Data Analysis",
      "Pandas and NumPy",
      "Data Manipulation",
    ],
  },
  {
    title: "Database & Querying",
    icon: Database,
    items: ["SQL Fundamentals", "Database Management", "Data Extraction"],
  },
  {
    title: "Data Visualization",
    icon: PieChart,
    items: [
      "Power BI Dashboards",
      "Charts and Data Visualization",
      "Business Reporting",
    ],
  },
  {
    title: "Business Analytics Tools",
    icon: FileSpreadsheet,
    items: ["Microsoft Excel", "Data Reporting", "Analytics Tools"],
  },
];
const dataCurriculum = [
  {
    module: "Module 1: Introduction to Data Analytics",
    items: [
      "Fundamentals of Data Analytics",
      "Role of Data in Business",
      "Data Analytics Workflow",
    ],
  },
  {
    module: "Module 2: Excel for Data Analysis",
    items: ["Excel Basics", "Data Cleaning", "Pivot Tables", "Data Visualization in Excel"],
  },
  {
    module: "Module 3: SQL for Data Analysis",
    items: ["SQL Basics", "Data Retrieval Queries", "Joins and Aggregations", "Database Analysis"],
  },
  {
    module: "Module 4: Python for Data Analytics",
    items: [
      "Python Programming Basics",
      "Data Analysis with Pandas",
      "Data Manipulation with NumPy",
      "Data Visualization",
    ],
  },
  {
    module: "Module 5: Data Visualization",
    items: ["Power BI Fundamentals", "Dashboard Creation", "Interactive Data Visualization"],
  },
  {
    module: "Module 6: Business Analytics",
    items: ["Data Interpretation", "Business Insights", "Decision-Making with Data"],
  },
  {
    module: "Module 7: Project Development",
    items: ["Data Analytics Project", "Data Visualization Dashboard", "Portfolio Creation"],
  },
];

const dataCareers = [
  "Data Analyst",
  "Business Analyst",
  "Data Visualization Specialist",
  "Business Intelligence Analyst",
  "Junior Data Scientist",
];

const dataAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students pursuing computer science, statistics, business, or related fields who want to build careers in data analytics.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals who want to upgrade their skills in data analysis and business intelligence.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and interest in working with data.",
  },
  {
    title: "Entrepreneurs",
    icon: Rocket,
    description:
      "Business owners who want to analyze business data and improve decision-making.",
  },
];

const dataBenefits = [
  "Learn modern data analytics techniques",
  "Gain practical experience through real-world analytics projects",
  "Build a professional analytics portfolio",
  "Improve data interpretation and decision-making skills",
  "Increase job opportunities in the data analytics industry",
  "Gain experience with industry analytics tools",
];
const dataFaqs = [
  {
    question: "Who can join the Data Analytics course?",
    answer:
      "Anyone with basic computer knowledge and interest in data analysis can join this course. No prior programming experience is required.",
  },
  {
    question: "Is data analytics a good career?",
    answer:
      "Yes. Data analytics is one of the most in-demand careers in the technology industry, as organizations increasingly rely on data to make business decisions.",
  },
  {
    question: "What is the salary of a data analyst?",
    answer:
      "Entry-level data analysts in India can earn between ?4 LPA and ?8 LPA, depending on skills and experience.",
  },
  {
    question: "Will I work on real projects during the course?",
    answer:
      "Yes. Students will work on real-world data analysis projects, helping them build strong portfolios and practical skills.",
  },
  {
    question: "Does Coding Campuz provide placement assistance?",
    answer:
      "Yes. Coding Campuz provides placement support, internship opportunities, and career guidance to help students start their careers in data analytics.",
  },
];

const dataSnapshot = [
  { label: "Duration", value: "5 Months" },
  { label: "Modules", value: "8" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function DataAnalyticsCourse() {
  return (
    <CourseDetailSaaS
      courseId="data-analytics"
      seo={dataSeo}
      hero={{
        kicker: "Data Analytics Course in Kochi",
        title: "Data Analytics",
        accent: "Course in Kochi",
        tagline: "Become a Professional Data Analyst",
        paragraphs: [
          "Looking for the best Data Analytics course in Kochi? Coding Campuz offers a comprehensive Data Analytics training program designed to help students gain the skills required to analyze, interpret, and visualize data for business decision-making.",
          "Data analytics is one of the fastest-growing fields in technology, with companies relying on data to understand customers, optimize operations, and improve business strategies.",
          "In this course, students will learn Python for data analysis, SQL for database management, Excel for business analytics, and Power BI for data visualization.",
          "Through hands-on training and real-world projects, Coding Campuz prepares students for successful careers as Data Analysts or Business Intelligence professionals.",
          "Coding Campuz also provides internship opportunities and placement assistance, helping students enter the data analytics industry.",
        ],
        stats: ["Duration: 5 Months", "8 Modules", "3-Month Internship"],
        image: {
          src: "/assets/images/data-analytics.jpg",
          alt: "Data Analytics Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: dataSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "Data Analytics Training?",
          items: dataWhy,
        },
        tech: {
          title: "Data Analytics Skills You Will Learn",
          items: dataSkills,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: dataCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the Data Analytics course, students can apply for roles such as:",
          roles: dataCareers,
          outro:
            "Data analytics professionals are in high demand across industries such as IT, finance, healthcare, marketing, and e-commerce.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: dataAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: dataBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: dataFaqs,
        },
      }}
      anchors={{
        why: "data-why",
        tech: "data-skills",
        curriculum: "data-curriculum",
        career: "data-career",
        audience: "data-audience",
        benefits: "data-benefits",
        faq: "data-faq",
      }}
    />
  );
}
