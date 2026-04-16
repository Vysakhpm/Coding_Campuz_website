import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaClock, FaSearch, FaUser } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import ArticleCard from "../components/ArticleCard";
import { buttonBase, buttonVariants } from "../utils/ui";

const categories = [
  "All",
  "Programming",
  "Career",
  "AI",
  "Web Development",
  "Cloud",
  "Data Analytics",
];

const articles = [
  {
    title: "How to Become a Full Stack Developer in 2026",
    description:
      "A complete roadmap for beginners who want to start a career in full stack development.",
    category: "Web Development",
    readingTime: "8 min read",
    author: "Coding Campuz Team",
    image: "/assets/images/article-details-large.jpg",
    slug: "full-stack-developer-roadmap",
    featured: true,
  },
  {
    title: "Python vs JavaScript: Which One Should You Learn First?",
    description:
      "Compare ecosystems, job demand, and learning paths to pick the right first language.",
    category: "Programming",
    readingTime: "6 min read",
    author: "Ayesha Nair",
    image: "/assets/images/coding.png",
    slug: "python-vs-javascript",
  },
  {
    title: "Top 10 Projects for Full Stack Developers",
    description:
      "Standout portfolio ideas that demonstrate real-world engineering skills.",
    category: "Web Development",
    readingTime: "7 min read",
    author: "Rahul Menon",
    image: "/assets/images/fuull-stack-development.jpg",
    slug: "top-projects-full-stack",
  },
  {
    title: "Why Data Analytics is One of the Best Careers in 2026",
    description:
      "Explore the skills, tools, and roles driving the analytics boom.",
    category: "Data Analytics",
    readingTime: "5 min read",
    author: "Sneha Thomas",
    image: "/assets/images/data-analytics.jpg",
    slug: "data-analytics-career-2026",
  },
  {
    title: "MERN Stack Roadmap for Beginners",
    description:
      "A step-by-step plan to master MongoDB, Express, React, and Node.js.",
    category: "Web Development",
    readingTime: "6 min read",
    author: "Adil Khan",
    image: "/assets/images/frontend.png",
    slug: "mern-stack-roadmap",
  },
  {
    title: "Cloud Computing Career Guide",
    description:
      "Build cloud-native skills that open doors to high-growth tech roles.",
    category: "Cloud",
    readingTime: "6 min read",
    author: "Priya Iyer",
    image: "/assets/images/cloud.png",
    slug: "cloud-computing-career-guide",
  },
  {
    title: "How to Prepare for Software Developer Interviews",
    description:
      "Structured prep strategies, mock interviews, and problem-solving frameworks.",
    category: "Career",
    readingTime: "5 min read",
    author: "Coding Campuz Team",
    image: "/assets/images/article-details-small.jpg",
    slug: "software-interview-prep",
  },
];

export default function Articles() {
  useRevealOnScroll();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredArticle = articles.find((article) => article.featured) || null;

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let list = articles.filter((article) => !article.featured);

    if (activeCategory !== "All") {
      list = list.filter((article) => article.category === activeCategory);
    }

    if (query) {
      list = list.filter((article) => {
        return (
          article.title.toLowerCase().includes(query) ||
          article.description.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query)
        );
      });
    }

    return list;
  }, [searchTerm, activeCategory]);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="articles-page relative z-10">
        <section className="bg-gradient-to-br from-indigo-50 via-white to-blue-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm" data-reveal>
              Coding Campuz Articles
            </div>
            <h1 className="premium-heading home-testimonial-heading mt-4" data-reveal>
              Tech Articles & Learning Resources
            </h1>
            <p className="mt-4 text-base text-slate-600 max-w-2xl mx-auto" data-reveal>
              Explore expert insights, coding tutorials, career guidance, and industry trends from Coding Campuz.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4" data-reveal>
              <div className="relative w-full max-w-xl">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search articles..."
                  className="w-full rounded-full border border-slate-200 bg-white px-12 py-3 text-sm text-slate-700 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-md"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-200 hover:text-indigo-600"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {featuredArticle ? (
              <article
                className="grid gap-0 overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:grid-cols-[1.1fr_1fr]"
                data-reveal
              >
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  loading="lazy"
                  decoding="async"
                  className="h-64 w-full object-cover lg:h-full"
                />
                <div className="flex flex-col justify-between gap-6 p-8 lg:p-10">
                  <div className="space-y-4">
                    <span className="w-fit rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {featuredArticle.category}
                    </span>
                    <h2 className="text-2xl font-semibold text-slate-900">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-base text-slate-600">
                      {featuredArticle.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <FaUser className="text-slate-400" aria-hidden="true" />
                        {featuredArticle.author}
                      </span>
                      <span className="flex items-center gap-2">
                        <FaClock className="text-slate-400" aria-hidden="true" />
                        {featuredArticle.readingTime}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/articles/${featuredArticle.slug}`}
                    className={`${buttonBase} ${buttonVariants.gradient} w-fit hover:scale-105`}
                  >
                    Read featured article
                  </Link>
                </div>
              </article>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
                No articles available yet. Check back soon!
              </div>
            )}
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))
              ) : (
                <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
                  No articles available yet. Check back soon!
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
