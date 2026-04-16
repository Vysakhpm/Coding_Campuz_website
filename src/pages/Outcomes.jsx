import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

const successStats = [
  { label: "Students placed", value: "620+" },
  { label: "Hiring partners", value: "80+" },
  { label: "Average salary hike", value: "2.4x" },
  { label: "Projects shipped", value: "300+" },
];

const hiringCompanies = [
  "TCS",
  "Infosys",
  "Wipro",
  "UST",
  "Accenture",
  "Cognizant",
  "IBM",
  "Tech Mahindra",
];

const testimonials = [
  {
    name: "Veena Nair",
    quote:
      "The training was focused, practical, and helped me land interviews quickly.",
  },
  {
    name: "Gokul G",
    quote:
      "Projects and mentor reviews gave me real confidence before placements.",
  },
  {
    name: "Fathima Shifa",
    quote:
      "Supportive faculty and structured learning made the journey smooth.",
  },
];

export default function Outcomes() {
  useRevealOnScroll();

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10">
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-3xl" data-reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                Outcomes
              </span>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Results that speak for themselves.
              </h1>
              <p className="mt-4 text-base text-slate-600">
                See how our learners translate training into career success.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <h2 className="text-2xl font-semibold text-slate-900" data-reveal>
              Placement highlights
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {successStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  data-reveal
                >
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  <p className="mt-2 text-base text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <h2 className="text-2xl font-semibold text-slate-900" data-reveal>
              Hiring companies
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {hiringCompanies.map((company) => (
                <div
                  key={company}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center text-base font-semibold text-slate-900"
                  data-reveal
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <h2 className="text-2xl font-semibold text-slate-900" data-reveal>
              Student success stories
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  data-reveal
                >
                  <p className="text-base text-slate-600">{item.quote}</p>
                  <p className="mt-4 text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
