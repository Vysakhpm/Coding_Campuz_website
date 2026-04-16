import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import CourseCard from "./CourseCard";

export default function CoursesCarousel({ courses }) {
  const trackRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    const amount = trackRef.current.clientWidth * 0.9;
    trackRef.current.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <div className="carousel-container">
      <button
        type="button"
        className="carousel-nav carousel-nav--left"
        aria-label="Previous courses"
        onClick={() => scrollByAmount(-1)}
      >
        <FaChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="carousel-nav carousel-nav--right"
        aria-label="Next courses"
        onClick={() => scrollByAmount(1)}
      >
        <FaChevronRight aria-hidden="true" />
      </button>
      <div ref={trackRef} className="carousel-track [grid-auto-rows:1fr]">
        {courses.map((course) => (
          <CourseCard key={course.courseId || course.title} {...course} />
        ))}
      </div>
    </div>
  );
}
