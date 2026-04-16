import { Link } from "react-router-dom";
import { buttonBase, buttonVariants } from "../utils/ui";
import { getCarouselCourses } from "../data/courseCatalog";
import CoursesCarousel from "./CoursesCarousel";


export default function Programs() {
  const courses = getCarouselCourses();
  return (
    <section id="programs" className="py-20 bg-gradient-to-r from-[#05070f] via-[#071f47] to-[#0b2d7a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-10 flex items-center justify-between gap-6 max-lg:flex-col max-lg:items-start">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200">
                Top-Rated Programs
              </span>
              <span className="hidden h-px flex-1 bg-white/25 md:block" />
            </div>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.8rem)] font-bold !text-white">
              Master the skills that matter most
            </h2>
          </div>
          <Link
            className={`${buttonBase} ${buttonVariants.gradient} text-sm`}
            to="/programs"
          >
            Browse Programs
          </Link>
        </div>
        <CoursesCarousel courses={courses} />
      </div>
    </section>
  );
}











