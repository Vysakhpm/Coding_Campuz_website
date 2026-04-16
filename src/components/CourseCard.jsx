import { Link } from "react-router-dom";

export default function CourseCard({
  image,
  programTag,
  programLabel,
  rating,
  title,
  courseId,
  description,
  level,
  hours,
  ariaHidden = false,
}) {
  const imageAlt = ariaHidden ? "" : title;

  return (
    <article
      className="group relative w-[260px] flex-none cursor-pointer overflow-hidden rounded-xl bg-white text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      aria-hidden={ariaHidden ? "true" : undefined}
    >
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy" decoding="async"
          className="h-40 w-full rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-1.5 p-3.5">
        <span className="inline-block rounded bg-yellow-100 px-2 py-1 text-xs font-normal text-black">
          {level}
        </span>

        <h4 className="text-[15px] font-bold leading-snug text-black sm:text-[16px]">
          {title}
        </h4>

        <div className="text-sm text-black">{programLabel}</div>

        <div className="flex items-center gap-3 text-sm">
          <span className="course-card-rating">{rating}</span>
          <span className="text-black">{hours}</span>
        </div>

        <p className="line-clamp-2 text-sm font-normal leading-relaxed text-black">
          {description}
        </p>

        <div className="text-xs font-normal uppercase tracking-wide text-black">
          {programTag}
        </div>

        <div className="flex items-center justify-between pt-1">
          <Link
            className="course-card-cta whitespace-nowrap !text-[0.78rem] !font-semibold tracking-[0.02em]"
            to={courseId ? `/programs/${courseId}` : "/programs"}
          >
            View Program <span aria-hidden="true" className="ml-1">&rarr;</span>
          </Link>
          <Link
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/30 bg-gradient-to-r from-[#2f86ff] via-[#4b73e7] to-[#6d22c6] px-2.5 py-1 text-[0.64rem] font-semibold tracking-[0.08em] !text-white shadow-[0_6px_14px_rgba(47,134,255,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_18px_rgba(47,134,255,0.4)]"
            to="/join-now"
          >
            Enroll now
          </Link>
        </div>
      </div>
    </article>
  );
}












