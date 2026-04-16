import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { buttonBase, buttonVariants } from "../utils/ui";
import { buildMailtoLink } from "../utils/mailto";
import { getJoinNowCourses } from "../data/courseCatalog";

const contactItems = [
  {
    label: "Address",
    value: "Coding Campuz, Kakkanad, Kochi, Kerala 682037",
    icon: FaMapMarkerAlt,
  },
  {
    label: "Phone",
    value: "+91 81297 66988",
    icon: FaPhoneAlt,
  },
  {
    label: "Email",
    value: "Info@codingcampuz.online",
    icon: FaEnvelope,
  },
  {
    label: "Working Hours",
    value: "09:00 AM - 06:00 PM",
    icon: FaClock,
  },
];

export default function Contact() {
  useRevealOnScroll();
  const courses = getJoinNowCourses();

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: (data.get("name") || "").toString().trim(),
      email: (data.get("email") || "").toString().trim(),
      phone: (data.get("phone") || "").toString().trim(),
      city: (data.get("city") || "").toString().trim(),
      course: (data.get("course") || "").toString().trim(),
      message: (data.get("message") || "").toString().trim(),
    };
    const subject = payload.name
      ? `New enquiry from ${payload.name}`
      : "New enquiry from website";
    const bodyLines = [
      `Name: ${payload.name || "-"}`,
      `Email: ${payload.email || "-"}`,
      `Phone: ${payload.phone || "-"}`,
      `City: ${payload.city || "-"}`,
      `Course: ${payload.course || "-"}`,
      `Message: ${payload.message || "-"}`,
    ];
    window.location.href = buildMailtoLink({
      subject,
      body: bodyLines.join('\n'),
    });
    form.reset();
  };

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="contact-page relative z-10">
        <section className="contact-hero">
          <div className="contact-hero-overlay" aria-hidden="true" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl" data-reveal>
              <span className="contact-hero-kicker">Contact With Us</span>
              <h1 className="contact-hero-title">
                Keep In Touch{" "}
                <span className="contact-hero-highlight">With Us</span>
              </h1>
              <p className="contact-hero-subtitle">
                If you require clarifications on any of the courses or the
                admission process, we are happy to help.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-main">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div className="contact-info-card" data-reveal>
                <h2 className="contact-section-title">Coding Campuz Address</h2>
                <p className="contact-section-lead">
                  Reach out for program guidance, free demos, or campus visits.
                </p>
                <div className="contact-info-list">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="contact-info-row">
                        <div className="contact-info-icon">
                          <Icon className="text-lg" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="contact-info-label">{item.label}</p>
                          <p className="contact-info-value">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <form className="contact-form-card" data-reveal onSubmit={handleSubmit}>
                <h2 className="contact-section-title">Get in Touch</h2>
                <p className="contact-section-lead">
                  Share your details and our team will reach out quickly.
                </p>
                <div className="contact-form-grid">
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-name">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Name"
                      className="contact-input"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-email">
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="E-mail"
                      className="contact-input"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-phone">
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="Phone"
                      className="contact-input"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label className="contact-label" htmlFor="contact-city">
                      City *
                    </label>
                    <input
                      id="contact-city"
                      name="city"
                      type="text"
                      placeholder="City"
                      className="contact-input"
                      required
                    />
                  </div>
                  <div className="contact-field contact-field-full">
                    <label className="contact-label" htmlFor="contact-course">
                      Select Course *
                    </label>
                    <select id="contact-course" name="course" className="contact-input" required>
                      <option value="">Choose a course</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="contact-field contact-field-full">
                    <label className="contact-label" htmlFor="contact-message">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      placeholder="Message"
                      className="contact-input"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className={`${buttonBase} ${buttonVariants.gradient} contact-submit`}
                >
                  Submit enquiry
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="contact-location">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="contact-location-head" data-reveal>
              <h2 className="contact-section-title">Find Us at Coding Campuz</h2>
              <p className="contact-section-lead">
                Visit our campus or reach out online. We are happy to guide you.
              </p>
            </div>
            <div className="contact-location-grid">
              <div className="contact-location-image" data-reveal>
                <img
                  src="/assets/images/img3.jpg"
                  alt="Coding Campuz campus"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="contact-location-map" data-reveal>
                <iframe
                  title="Coding Campuz location"
                  src="https://maps.google.com/maps?q=Coding%20Campuz%2C%20Kakkanad%2C%20Kochi%2C%20Kerala%20682037&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-80 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
            <Footer />
    </>
  );
}





