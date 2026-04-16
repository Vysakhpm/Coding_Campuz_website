import { useState } from "react";
import { Link } from "react-router-dom";
import { getJoinNowCourses } from "../data/courseCatalog";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import { openRazorpayPayment } from "../utils/razorpayPayment";
import { addPaymentReport, getLocalDateKey } from "../data/paymentStore";
import { calculateSavings, formatInr } from "../utils/formatInr";
import {
  FaArrowRight,
  FaBookOpen,
  FaBriefcase,
  FaChalkboardTeacher,
  FaChevronDown,
  FaCheckCircle,
  FaEnvelope,
  FaGlobe,
  FaGraduationCap,
  FaInfoCircle,
  FaLock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUser,
  FaUsers,
} from "react-icons/fa";


const highlights = [
  {
    title: "Expert Training",
    description: "Industry professionals as mentors",
    icon: FaChalkboardTeacher,
  },
  {
    title: "Live Projects",
    description: "Real-world experience",
    icon: FaUsers,
  },
  {
    title: "100% Placement Assistance",
    description: "Guaranteed job assistance",
    icon: FaBriefcase,
  },
  {
    title: "Global Certification",
    description: "Globally accepted certification",
    icon: FaGlobe,
  },
];

export default function JoinNow() {
  useRevealOnScroll();
  const courses = getJoinNowCourses();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    whatsappNumber: "",
    courseId: "",
    referral: false,
    agree: false,
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedCourse = courses.find((course) => course.id === formData.courseId);
  const feeOriginal = selectedCourse?.feeOriginal ?? null;
  const feeOffer = selectedCourse?.feeOffer ?? null;
  const hasCourseSelection = Boolean(selectedCourse);
  const payableAmount =
    Number.isFinite(Number(feeOffer)) && Number(feeOffer) > 0
      ? Number(feeOffer)
      : Number.isFinite(Number(feeOriginal)) && Number(feeOriginal) > 0
        ? Number(feeOriginal)
        : null;
  const formattedPayable = formatInr(payableAmount);
  const formattedOriginal = formatInr(feeOriginal);
  const savings = calculateSavings(feeOriginal, feeOffer);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePayNow = async (event) => {
    event.preventDefault();
    setStatusMessage("");
    setErrorMessage("");

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    if (!formData.agree) {
      setErrorMessage("Please accept the terms and privacy policy to continue.");
      return;
    }

    if (!payableAmount) {
      setErrorMessage(
        hasCourseSelection
          ? "Fee details for this course are not available yet. Please contact admissions."
          : "Please select a course to view the fee before paying."
      );
      return;
    }

    setIsProcessing(true);
    try {
      const paymentResponse = await openRazorpayPayment(
        payableAmount,
        selectedCourse?.title || "Course Enrollment"
      );

      addPaymentReport({
        id:
          paymentResponse?.razorpay_payment_id ||
          `payment-${Date.now()}`,
        paymentId: paymentResponse?.razorpay_payment_id || "Pending",
        name: formData.name,
        email: formData.email,
        contactNumber: formData.contactNumber,
        whatsappNumber: formData.whatsappNumber,
        courseId: formData.courseId,
        courseTitle: selectedCourse?.title || "Course Enrollment",
        amount: payableAmount,
        dateKey: getLocalDateKey(),
        timestamp: Date.now(),
      });
      setStatusMessage(
        "Payment successful! Our admissions team will contact you shortly."
      );
    } catch (error) {
      if (error?.message && error.message !== "Payment dismissed") {
        setErrorMessage("Payment was not completed. Please try again.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <main className="bg-[#eef1f7] text-slate-900">
        <section className="min-h-[100vh] pt-0 pb-0">
          <div className="grid min-h-[100vh] items-stretch lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <aside className="relative h-full overflow-hidden bg-gradient-to-br from-[#6d22c6] via-[#3a4bbb] to-[#1e6fd6] px-6 py-12 text-white sm:px-10 lg:px-12 lg:py-16">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-24 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-10">
                <div className="flex items-center gap-4">
                  <div className="about-hero-orb relative flex h-28 w-28 items-center justify-center rounded-[32px] bg-white/15 p-3 shadow-[0_20px_44px_rgba(15,23,42,0.38)] ring-1 ring-white/25 sm:h-32 sm:w-32 animate-[aboutFloat_10s_ease-in-out_infinite]">
                    <div
                      className="pointer-events-none absolute -inset-3 rounded-[34px] bg-white/20 blur-2xl opacity-60"
                      aria-hidden="true"
                    />
                    <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-white/95 p-2 shadow-[0_12px_24px_rgba(15,23,42,0.25)]">
                      <img
                        src="/assets/images/logo_new.jpeg"
                        alt="Coding Campuz"
                        className="h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-[1.2rem] font-semibold tracking-tight !text-white">
                      Coding Campuz
                    </p>
                    <p className="text-[0.7rem] uppercase tracking-[0.26em] text-white/70">
                      Where Skills Become Careers
                    </p>
                  </div>
                </div>

                <div className="space-y-4" data-reveal>
                  <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight !text-white sm:text-5xl lg:text-[3.5rem] font-['Playfair_Display']">
                    Have{" "}
                    <span className="text-yellow-300 drop-shadow-[0_2px_6px_rgba(250,204,21,0.45)]">
                      900+
                    </span>{" "}
                    placements at Coding Campuz
                  </h1>
                  <p className="max-w-md text-[0.98rem] leading-relaxed text-white/85 sm:text-[1.05rem]">
                    Start your journey in technology with Kerala's leading IT
                    training institute. Get industry-ready skills with 100%
                    placement assistance.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2" data-reveal>
                  {highlights.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm shadow-[0_12px_26px_rgba(15,23,42,0.2)] ring-1 ring-white/10"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-yellow-200">
                            <Icon className="text-lg" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-[0.95rem] font-semibold !text-white">
                              {item.title}
                            </p>
                            <p className="text-[0.78rem] leading-relaxed text-white/75">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  className="space-y-4 border-t border-white/20 pt-6 text-sm"
                  data-reveal
                >
                  <p className="text-[0.95rem] font-semibold !text-white">
                    Need help? Contact us:
                  </p>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                      <FaEnvelope className="text-sm" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                        Email
                      </p>
                      <p className="text-[0.95rem] text-white/90">info@codingcampuz.online</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                      <FaPhoneAlt className="text-sm" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                        Phone
                      </p>
                      <p className="text-[0.95rem] text-white/90">+91 81297 66988</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                      <FaMapMarkerAlt className="text-sm" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                        Location
                      </p>
                      <p className="text-[0.95rem] text-white/90">
                        Kakkanad, Kochi, Kerala 682037
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="flex h-full items-center justify-center bg-gradient-to-b from-[#eef1f7] to-[#f6f2ff] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
              <div className="w-full max-w-[560px]">
                <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/70">
                  <div className="bg-gradient-to-r from-[#2f86ff] via-[#4b73e7] to-[#7a35d7] px-7 py-7 text-center text-white sm:px-8">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/20 shadow-[0_10px_18px_rgba(15,23,42,0.3)]">
                      <FaGraduationCap className="text-xl text-white" aria-hidden="true" />
                    </div>
                    <h2 className="mt-3 text-[1.9rem] font-semibold !text-white font-['Playfair_Display']">
                      Enroll Now
                    </h2>
                    <p className="text-sm text-white/80">
                      Start your tech journey today
                    </p>
                  </div>

                  <form
                    className="space-y-8 px-7 py-9 sm:px-9 sm:py-11"
                    onSubmit={handlePayNow}
                  >
                    {statusMessage ? (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                        {statusMessage}
                      </div>
                    ) : null}
                    {errorMessage ? (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                        {errorMessage}
                      </div>
                    ) : null}

                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[1rem] font-semibold text-slate-800">
                        <FaUser className="text-blue-500" aria-hidden="true" />
                        Personal Information
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Your Name
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name *"
                            autoComplete="name"
                            required
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 placeholder:text-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          />
                        </label>
                        <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Email
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address *"
                            autoComplete="email"
                            required
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-slate-700 placeholder:text-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          />
                        </label>
                        <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Contact Number
                          <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[0.7rem] font-semibold text-slate-500">
                              +91
                            </span>
                            <input
                              type="tel"
                              name="contactNumber"
                              value={formData.contactNumber}
                              onChange={handleChange}
                              placeholder="Contact Number *"
                              autoComplete="tel"
                              inputMode="numeric"
                              required
                              className="w-full bg-transparent text-[0.95rem] text-slate-700 placeholder:text-slate-400 outline-none"
                            />
                          </div>
                        </label>
                        <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Whatsapp Number
                          <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[0.7rem] font-semibold text-slate-500">
                              +91
                            </span>
                            <input
                              type="tel"
                              name="whatsappNumber"
                              value={formData.whatsappNumber}
                              onChange={handleChange}
                              placeholder="Whatsapp Number *"
                              autoComplete="tel"
                              inputMode="numeric"
                              required
                              className="w-full bg-transparent text-[0.95rem] text-slate-700 placeholder:text-slate-400 outline-none"
                            />
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[1rem] font-semibold text-slate-800">
                        <FaBookOpen className="text-blue-500" aria-hidden="true" />
                        Course Selection
                      </div>
                      <label className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                        Course
                        <div className="relative mt-2">
                          <select
                            name="courseId"
                            value={formData.courseId}
                            onChange={handleChange}
                            required
                            className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 pr-11 text-[0.95rem] text-slate-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                          >
                            <option value="">Select Course *</option>
                            {courses.map((course) => (
                              <option key={course.id} value={course.id}>
                                {course.title}
                              </option>
                            ))}
                          </select>
                          <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />
                        </div>
                      </label>
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-slate-500">
                            Fee Structure
                          </p>
                          {feeOffer && feeOriginal ? (
                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                              Offer
                            </span>
                          ) : null}
                        </div>
                        {formattedPayable ? (
                          <>
                            <div className="mt-3 flex flex-wrap items-baseline gap-3">
                              <span className="text-2xl font-semibold text-slate-900">
                                {formattedPayable}
                              </span>
                              {feeOffer && formattedOriginal ? (
                                <span className="text-sm font-semibold text-slate-500 line-through">
                                  {formattedOriginal}
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-1 text-xs text-emerald-600">
                              {savings
                                ? `You save ${formatInr(savings)} with the current offer.`
                                : "Complete course fee with flexible payment options."}
                            </p>
                          </>
                        ) : (
                          <p className="mt-3 text-sm text-slate-500">
                            {hasCourseSelection
                              ? "Fee details will be shared by our admissions team."
                              : "Select a course to see the latest fee details."}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[1rem] font-semibold text-slate-800">
                        <FaCheckCircle className="text-blue-500" aria-hidden="true" />
                        Agreement and Terms
                      </div>
                      <label className="flex items-start gap-3 text-[0.95rem] text-slate-600">
                        <input
                          type="checkbox"
                          name="referral"
                          checked={formData.referral}
                          onChange={handleChange}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        I came through a referral
                      </label>
                      <label className="flex items-start gap-3 text-[0.95rem] text-slate-600">
                        <input
                          type="checkbox"
                          name="agree"
                          checked={formData.agree}
                          onChange={handleChange}
                          required
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>
                          I agree to the{" "}
                          <Link to="/terms" className="text-blue-600 hover:underline">
                            Terms and Conditions
                          </Link>{" "}
                          and{" "}
                          <Link to="/privacy" className="text-blue-600 hover:underline">
                            Privacy Policy
                          </Link>
                        </span>
                      </label>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="submit"
                        disabled={isProcessing || !payableAmount}
                        className={`relative flex w-full flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-[#2fbf71] to-[#16a34a] px-6 py-3.5 text-white shadow-[0_18px_36px_rgba(16,185,129,0.35)] transition ${
                          isProcessing || !payableAmount
                            ? "cursor-not-allowed opacity-70"
                            : "hover:-translate-y-0.5 hover:shadow-[0_22px_42px_rgba(16,185,129,0.45)]"
                        }`}
                      >
                        <span className="flex items-center gap-2 text-[1rem] font-semibold">
                          {isProcessing ? "Processing..." : formattedPayable ? `Pay ${formattedPayable}` : "Pay Now"}
                          {!isProcessing && <FaArrowRight className="text-sm" />}
                        </span>
                        <span className="flex items-center gap-1 text-[0.7rem] text-white/80">
                          <FaLock className="text-[0.7rem]" aria-hidden="true" />
                          Secure
                        </span>
                      </button>
                      <div className="flex items-center justify-center gap-2 text-xs text-amber-600">
                        <FaInfoCircle className="text-xs" aria-hidden="true" />
                        Offer fee is applied at checkout. Payments are non-refundable.
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}






