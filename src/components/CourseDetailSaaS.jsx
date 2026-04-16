import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { buttonBase, buttonVariants } from "../utils/ui";
import Navbar from "./Navbar";
import Footer from "./Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import { getCourseById } from "../data/courseCatalog";
import { calculateSavings, formatInr } from "../utils/formatInr";

const sectionSpacing =
  "mx-auto max-w-7xl px-6 py-10 sm:py-12 lg:px-8 lg:py-16";
const premiumCard =
  "rounded-2xl bg-gradient-to-br from-[#2b0a4f]/95 via-[#4a117a]/92 to-[#1b062a]/95 text-slate-100 border border-violet-400/40 shadow-[0_28px_80px_rgba(26,8,52,0.7)] ring-1 ring-white/15 backdrop-blur-xl";
const careerCapsuleStyles = [
  "bg-gradient-to-r from-indigo-500 to-blue-500 text-white",
  "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white",
  "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
  "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
  "bg-gradient-to-r from-sky-500 to-cyan-500 text-white",
  "bg-gradient-to-r from-rose-500 to-pink-500 text-white",
];
const cardIconStyles = [
  "bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-[0_10px_22px_rgba(59,130,246,0.45)]",
  "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-[0_10px_22px_rgba(139,92,246,0.45)]",
  "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-[0_10px_22px_rgba(16,185,129,0.45)]",
  "bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-[0_10px_22px_rgba(245,158,11,0.45)]",
  "bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-[0_10px_22px_rgba(14,165,233,0.45)]",
  "bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-[0_10px_22px_rgba(244,63,94,0.45)]",
];

const setMetaDescription = (content) => {
  if (typeof document === "undefined") return;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
};

export default function CourseDetailSaaS({ seo, hero, sections, anchors, courseId }) {
  useRevealOnScroll();

  useEffect(() => {
    if (!seo) return;
    document.title = seo.title;
    setMetaDescription(seo.description);
  }, [seo]);

  const { why, tech, curriculum, career, audience, benefits, faq } = sections;
  const {
    kicker,
    title,
    accent,
    tagline,
    paragraphs,
    stats,
    image,
    snapshot,
  } = hero;
  const snapshotTitle = snapshot?.title ?? "Program Snapshot";
  const coursePricing = courseId ? getCourseById(courseId) : null;
  const feeOriginal = coursePricing?.feeOriginal ?? null;
  const feeOffer = coursePricing?.feeOffer ?? null;
  const feeToPay =
    Number.isFinite(Number(feeOffer)) && Number(feeOffer) > 0
      ? Number(feeOffer)
      : Number.isFinite(Number(feeOriginal)) && Number(feeOriginal) > 0
        ? Number(feeOriginal)
        : null;
  const savings = calculateSavings(feeOriginal, feeOffer);
  const formattedOffer = feeToPay ? formatInr(feeToPay) : null;
  const formattedOriginal = formatInr(feeOriginal);

  return (
    <>
      <Navbar />
      <main className="relative isolate bg-white text-slate-900">
        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-800 text-white py-0">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-32 right-0 h-72 w-72 rounded-full bg-indigo-400/30 blur-[120px]" />
            <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-blue-400/20 blur-[120px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_55%)]" />
          </div>
          <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:px-8 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="space-y-8" data-reveal>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  {kicker}
                </span>
                <div className="space-y-4">
                  <h1 className="premium-heading home-testimonial-heading course-hero-heading">
                    {title}
                    {accent ? (
                      <>
                        {" "}
                        <span className="home-testimonial-highlight font-serif italic text-sky-200">{accent}</span>
                      </>
                    ) : null}
                  </h1>
                  <p className="text-lg text-indigo-100 sm:text-xl">{tagline}</p>
                </div>
                <div className="space-y-4 text-sm sm:text-base text-white/95 [&_p]:text-white/95">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-white/90 sm:text-sm">
                  {stats.map((stat) => (
                    <span
                      className="rounded-full border border-white/20 bg-white/10 px-4 py-2"
                      key={stat}
                    >
                      {stat}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className={`${buttonBase} ${buttonVariants.gradient} !px-5 !py-2.5 text-sm`}
                  >
                    Talk to our mentors
                  </Link>
                  <a
                    href={`#${anchors.curriculum}`}
                    className={`${buttonBase} ${buttonVariants.gradient} !px-5 !py-2.5 text-sm`}
                  >
                    View curriculum
                  </a>
                </div>
              </div>
              <div className="relative" data-reveal>
                <div className="relative p-6 rounded-2xl bg-transparent">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-full border border-white/30 bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white/90 shadow-lg">
                    {image.tag}
                  </span>
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-2xl object-cover shadow-[0_20px_60px_rgba(12,9,24,0.35)]"
                  />
                </div>
                <div
                  className={`${premiumCard} mt-6 w-full p-6 sm:ml-auto sm:w-[360px]`}
                >
                  <h2 className="!text-base sm:!text-lg !leading-snug !font-semibold text-slate-100">
                    <span className="block">{snapshotTitle.split(" ")[0]}</span>
                    <span className="block">{snapshotTitle.split(" ").slice(1).join(" ")}</span>
                  </h2>
                  <div className="mt-3 space-y-3 text-sm text-slate-300">
                    {snapshot.items.map((item) => (
                      <div className="flex items-center justify-between" key={item.label}>
                        <span className="text-slate-400">{item.label}</span>
                        <span className="font-semibold text-slate-100">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  className={`${premiumCard} mt-4 w-full p-6 sm:ml-auto sm:w-[360px]`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
                      Course Fee
                    </p>
                    {feeOffer && feeOriginal ? (
                      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-emerald-200">
                        Offer
                      </span>
                    ) : null}
                  </div>
                  {formattedOffer ? (
                    <>
                      <div className="mt-3 flex flex-wrap items-baseline gap-3">
                        <span className="text-3xl font-semibold text-white">
                          {formattedOffer}
                        </span>
                        {feeOffer && formattedOriginal ? (
                          <span className="text-sm font-semibold text-slate-300 line-through">
                            {formattedOriginal}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-xs text-slate-300">
                        {savings
                          ? `Save ${formatInr(savings)} with the current offer`
                          : "Complete course fee (installment options available)."}
                      </p>
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-slate-300">
                      Fee details will be shared by our admissions team.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-0" id={anchors.why}>
          <div className={sectionSpacing}>
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {why.title}
                {why.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">{why.accent}</span>
                  </>
                ) : null}
              </h2>
            </div>
            <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
              {why.items.map((item, index) => {
                const iconStyle = cardIconStyles[index % cardIconStyles.length];
                return (
                  <div
                    className={`${premiumCard} p-6 transition hover:-translate-y-1`}
                    key={item}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${iconStyle}`}>
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-base font-semibold text-slate-100">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-0" id={anchors.tech}>
          <div className={sectionSpacing}>
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {tech.title}
                {tech.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">
                      {tech.accent}
                    </span>
                  </>
                ) : null}
              </h2>
            </div>
            <div className="mt-3 grid gap-6 lg:grid-cols-3" data-reveal>
              {tech.items.map((group, index) => {
                const Icon = group.icon ?? CheckCircle2;
                const iconStyle = cardIconStyles[index % cardIconStyles.length];
                return (
                  <div className={`${premiumCard} p-6`} key={group.title}>
                    <div className="flex items-center gap-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${iconStyle}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="!text-base sm:!text-lg !leading-snug !font-semibold text-slate-100">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="mt-3 space-y-3 text-sm text-slate-300">
                      {group.items.map((item) => (
                        <li className="flex items-start gap-2" key={item}>
                          <CheckCircle2
                            className="mt-0.5 h-3 w-3 text-indigo-500"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-0" id={anchors.curriculum}>
          <div className={sectionSpacing}>
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {curriculum.title}
                {curriculum.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">
                      {curriculum.accent}
                    </span>
                  </>
                ) : null}
              </h2>
            </div>
            <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
              {curriculum.items.map((module) => (
                <div
                  className={`${premiumCard} p-6 transition hover:-translate-y-1`}
                  key={module.module}
                >
                  <h3 className="!text-xs sm:!text-sm !leading-snug font-semibold uppercase tracking-[0.06em] text-slate-200">
                    {module.module}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {module.items.map((item) => (
                      <li className="flex items-start gap-2" key={item}>
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-0" id={anchors.career}>
          <div className={sectionSpacing}>
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {career.title}
                {career.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">
                      {career.accent}
                    </span>
                  </>
                ) : null}
              </h2>
            </div>
            <p className="mt-3 text-base text-slate-600" data-reveal>
              {career.intro}
            </p>
            <div className="mt-3 flex flex-wrap gap-3" data-reveal>
              {career.roles.map((role, index) => {
                const capsuleStyle = careerCapsuleStyles[index % careerCapsuleStyles.length];
                return (
                  <span
                    className="rounded-full p-[1px] bg-white/10 shadow-[0_12px_24px_rgba(15,23,42,0.18)]"
                    key={role}
                  >
                    <span className={`block rounded-full px-4 py-2 text-sm font-semibold ${capsuleStyle}`}>
                      {role}
                    </span>
                  </span>
                );
              })}
            </div>
            <p className="mt-3 text-base text-slate-600" data-reveal>
              {career.outro}
            </p>
          </div>
        </section>

        <section className="bg-slate-50 py-0" id={anchors.audience}>
          <div className={sectionSpacing}>
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {audience.title}
                {audience.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">
                      {audience.accent}
                    </span>
                  </>
                ) : null}
              </h2>
            </div>
            <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
              {audience.items.map((item, index) => {
                const Icon = item.icon ?? CheckCircle2;
                const iconStyle = cardIconStyles[index % cardIconStyles.length];
                return (
                  <div
                    className={`${premiumCard} p-6 transition hover:-translate-y-1`}
                    key={item.title}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${iconStyle}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 !text-base sm:!text-lg !leading-snug !font-semibold text-slate-100">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-0" id={anchors.benefits}>
          <div className={sectionSpacing}>
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {benefits.title}
                {benefits.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">
                      {benefits.accent}
                    </span>
                  </>
                ) : null}
              </h2>
            </div>
            <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
              {benefits.items.map((benefit, index) => {
                const iconStyle = cardIconStyles[index % cardIconStyles.length];
                return (
                  <div
                    className={`${premiumCard} p-6 transition hover:-translate-y-1`}
                    key={benefit}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`mt-1 flex h-7 w-7 items-center justify-center rounded-full ${iconStyle}`}>
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <p className="text-base font-semibold text-slate-100">
                        {benefit}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-0" id={anchors.faq}>
          <div className="mx-auto max-w-4xl px-6 py-10 sm:py-12 lg:px-8 lg:py-16">
            <div className="max-w-3xl" data-reveal>
              <h2 className="premium-heading home-testimonial-heading">
                {faq.title}
                {faq.accent ? (
                  <>
                    {" "}
                    <span className="home-testimonial-highlight font-serif italic text-blue-600">
                      {faq.accent}
                    </span>
                  </>
                ) : null}
              </h2>
            </div>
            <div className="mt-3 grid gap-4" data-reveal>
              {faq.items.map((item) => (
                <details
                  className={`${premiumCard} group p-6 transition hover:-translate-y-1`}
                  key={item.question}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-slate-100">
                    {item.question}
                    <ChevronDown className="h-3 w-3 text-slate-300 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 text-sm text-slate-300">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
















