import {
  BarChart3,
  Briefcase,
  GraduationCap,
  Mail,
  Megaphone,
  MousePointerClick,
  Rocket,
  Search,
  Sprout,
} from "lucide-react";
import CourseDetailSaaS from "../components/CourseDetailSaaS";

const digitalSeo = {
  title:
    "Digital Marketing Course in Kochi | SEO, Social Media & Google Ads Training | Coding Campuz",
  description:
    "Join the best Digital Marketing course in Kochi at Coding Campuz. Learn SEO, Social Media Marketing, Google Ads, Content Marketing, and Analytics with real-world projects, internship, and placement assistance.",
};

const digitalWhy = [
  "Industry-oriented digital marketing curriculum",
  "Learn SEO, Social Media Marketing, and Google Ads",
  "Hands-on live marketing campaigns",
  "Practical tools and analytics training",
  "3-month internship support",
  "100% placement assistance",
  "Expert mentors from the marketing industry",
];

const digitalSkills = [
  {
    title: "Search Engine Optimization (SEO)",
    icon: Search,
    items: [
      "Keyword Research",
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "SEO Tools",
    ],
  },
  {
    title: "Social Media Marketing",
    icon: Megaphone,
    items: [
      "Facebook Marketing",
      "Instagram Marketing",
      "LinkedIn Marketing",
      "Social Media Strategy",
      "Audience Engagement",
    ],
  },
  {
    title: "Paid Advertising",
    icon: MousePointerClick,
    items: [
      "Google Ads",
      "Pay-Per-Click (PPC) Campaigns",
      "Display Advertising",
      "Campaign Optimization",
    ],
  },
  {
    title: "Content & Email Marketing",
    icon: Mail,
    items: [
      "Content Strategy",
      "Blogging",
      "Email Campaigns",
      "Lead Generation",
    ],
  },
  {
    title: "Analytics & Tools",
    icon: BarChart3,
    items: [
      "Google Analytics",
      "Search Console",
      "Marketing Tools",
      "Performance Tracking",
    ],
  },
];
const digitalCurriculum = [
  {
    module: "Module 1: Introduction to Digital Marketing",
    items: [
      "Fundamentals of Digital Marketing",
      "Digital Marketing Channels",
      "Marketing Strategy Basics",
    ],
  },
  {
    module: "Module 2: Search Engine Optimization (SEO)",
    items: [
      "Keyword Research Techniques",
      "On-Page Optimization",
      "Off-Page SEO Strategies",
      "Technical SEO",
    ],
  },
  {
    module: "Module 3: Social Media Marketing",
    items: [
      "Social Media Platforms",
      "Content Creation",
      "Social Media Campaigns",
      "Brand Promotion",
    ],
  },
  {
    module: "Module 4: Paid Advertising",
    items: [
      "Google Ads Fundamentals",
      "PPC Campaign Management",
      "Ad Optimization Techniques",
    ],
  },
  {
    module: "Module 5: Content Marketing",
    items: ["Content Strategy", "Blogging Techniques", "Content Promotion"],
  },
  {
    module: "Module 6: Email Marketing",
    items: ["Email Campaign Creation", "Lead Generation Strategies", "Email Automation"],
  },
  {
    module: "Module 7: Web Analytics",
    items: ["Google Analytics", "Website Traffic Analysis", "Marketing Performance Tracking"],
  },
  {
    module: "Module 8: Project Development",
    items: [
      "Digital Marketing Campaign Project",
      "Real-World Marketing Strategy",
      "Portfolio Development",
    ],
  },
];

const digitalCareers = [
  "Digital Marketing Executive",
  "SEO Specialist",
  "Social Media Manager",
  "Content Marketing Specialist",
  "PPC / Google Ads Specialist",
];

const digitalAudiences = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Students who want to build careers in marketing, advertising, or business growth.",
  },
  {
    title: "Working Professionals",
    icon: Briefcase,
    description:
      "Professionals looking to upgrade their marketing skills or transition into digital marketing.",
  },
  {
    title: "Entrepreneurs",
    icon: Rocket,
    description:
      "Business owners who want to promote their products and services online.",
  },
  {
    title: "Beginners",
    icon: Sprout,
    description:
      "Anyone with basic computer knowledge and interest in marketing can join this course.",
  },
];

const digitalBenefits = [
  "Learn modern digital marketing strategies",
  "Gain practical experience through live campaigns",
  "Build a strong marketing portfolio",
  "Improve skills in online promotion and analytics",
  "Increase job opportunities in the marketing industry",
  "Gain experience with industry marketing tools",
];
const digitalFaqs = [
  {
    question: "Who can join the Digital Marketing course?",
    answer:
      "Anyone with basic computer knowledge and interest in marketing can join this course. No prior marketing experience is required.",
  },
  {
    question: "Is digital marketing a good career?",
    answer:
      "Yes. Digital marketing is one of the fastest-growing industries, with increasing demand for skilled professionals across companies and startups.",
  },
  {
    question: "What is the salary of a digital marketing professional?",
    answer:
      "Entry-level digital marketing professionals in India can earn between ?3 LPA and ?7 LPA, depending on skills and experience.",
  },
  {
    question: "Will I work on real marketing campaigns?",
    answer:
      "Yes. Students will work on live digital marketing projects and campaigns, helping them gain real-world experience.",
  },
  {
    question: "Does Coding Campuz provide placement assistance?",
    answer:
      "Yes. Coding Campuz provides placement support, internship opportunities, and career guidance to help students start their careers in digital marketing.",
  },
];

const digitalSnapshot = [
  { label: "Duration", value: "3 Months" },
  { label: "Modules", value: "6" },
  { label: "Internship Support", value: "3 Months" },
  { label: "Placement Assistance", value: "100%" },
  { label: "Certification", value: "Industry-recognized" },
];

export default function DigitalMarketingCourse() {
  return (
    <CourseDetailSaaS
      courseId="digital-marketing"
      seo={digitalSeo}
      hero={{
        kicker: "Digital Marketing Course in Kochi",
        title: "Digital Marketing",
        accent: "Course in Kochi",
        tagline: "Become a Professional Digital Marketing Expert",
        paragraphs: [
          "Looking for the best Digital Marketing course in Kochi? Coding Campuz offers a comprehensive Digital Marketing training program designed to help students master the skills required to promote businesses online.",
          "Digital marketing has become one of the most essential skills in today\'s business world, as companies rely heavily on online platforms to reach their customers.",
          "In this course, students will learn Search Engine Optimization (SEO), Social Media Marketing (SMM), Google Ads, Content Marketing, Email Marketing, and Web Analytics.",
          "Through practical training, live campaigns, and real-world projects, Coding Campuz prepares students to become successful Digital Marketing professionals.",
          "Coding Campuz also provides internship opportunities and placement assistance, helping students build careers in the rapidly growing digital marketing industry.",
        ],
        stats: ["Duration: 3 Months", "Live Projects", "3-Month Internship"],
        image: {
          src: "/assets/images/digitalmarketing.png",
          alt: "Digital Marketing Course in Kochi",
          tag: "Placement Ready",
        },
        snapshot: {
          title: "Program Snapshot",
          items: digitalSnapshot,
        },
      }}
      sections={{
        why: {
          title: "Why Choose Coding Campuz for",
          accent: "Digital Marketing Training?",
          items: digitalWhy,
        },
        tech: {
          title: "Digital Marketing Skills You Will Learn",
          items: digitalSkills,
        },
        curriculum: {
          title: "Course",
          accent: "Curriculum",
          items: digitalCurriculum,
        },
        career: {
          title: "Career Opportunities",
          accent: "After the Course",
          intro:
            "After completing the Digital Marketing course, students can apply for roles such as:",
          roles: digitalCareers,
          outro:
            "Digital marketing professionals are highly in demand as businesses increasingly rely on online marketing strategies to reach their customers.",
        },
        audience: {
          title: "Who Can Join",
          accent: "This Course?",
          items: digitalAudiences,
        },
        benefits: {
          title: "Benefits of Completing the",
          accent: "Course",
          items: digitalBenefits,
        },
        faq: {
          title: "Frequently Asked",
          accent: "Questions",
          items: digitalFaqs,
        },
      }}
      anchors={{
        why: "digital-why",
        tech: "digital-skills",
        curriculum: "digital-curriculum",
        career: "digital-career",
        audience: "digital-audience",
        benefits: "digital-benefits",
        faq: "digital-faq",
      }}
    />
  );
}
