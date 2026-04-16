import { Link } from "react-router-dom";
import { FaClock } from "react-icons/fa";
import { buttonBase, buttonVariants } from "../utils/ui";

export default function ArticleCard({ article }) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      data-reveal
    >
      <div className="overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          decoding="async"
          className="h-48 w-full rounded-t-xl object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex h-full flex-col gap-3 p-6">
        <span className="w-fit rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          {article.category}
        </span>
        <h3 className="text-lg font-semibold text-slate-900">{article.title}</h3>
        <p className="text-sm text-slate-600">{article.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-slate-500">
          <span className="flex items-center gap-2">
            <FaClock className="text-slate-400" aria-hidden="true" />
            {article.readingTime}
          </span>
          <Link
            to={`/articles/${article.slug}`}
            className={`${buttonBase} ${buttonVariants.gradient} !px-4 !py-2 text-xs hover:scale-105`}
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  );
}
