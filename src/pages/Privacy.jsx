import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

const sections = [
  {
    title: "Privacy Policy",
    body: "Ensuring your trust and security.",
  },
  {
    title: "Private Data We Receive and Collect",
    body:
      "At Coding Campuz, our clients' privacy and security are our utmost priority. This Privacy Policy elucidates how we gather, utilize, and safeguard the personal data entrusted to us by our valued clients.",
  },
  {
    title: "Information Collection: Every Visit Matters",
    body:
      "At Coding Campuz, we value every interaction with our website visitors. Whether you're here to explore our courses, seek information, or engage with our content, your presence is significant to us. We strive to make each visit meaningful, ensuring that your experience is informative, enjoyable, and secure. Your trust is paramount, and we are committed to transparently outlining how we collect, use, and protect your data throughout your journey with us.",
  },
  {
    title: "Data Usage",
    body:
      "We use the collected information for account registration, communicating important updates and notifications to users, delivering personalized content based on their preferences, analyzing user behavior for improving our services, and occasionally for targeted advertising purposes.",
  },
  {
    title: "Advantages of Working with Our Service",
    body:
      "Explore the myriad advantages of choosing our service for your software training needs. From expert-led courses to personalized learning experiences, we provide the tools and resources necessary to excel in your career. Join us and unlock your full potential in the ever-evolving world of technology.",
  },
  {
    title: "Expert-Led Instruction",
    body:
      "Benefit from our team of seasoned instructors who bring real-world experience and expertise to the classroom, ensuring that you receive top-notch guidance and instruction tailored to your learning goals.",
  },
  {
    title: "Flexible Learning Options",
    body:
      "Enjoy the flexibility of choosing from a variety of courses, schedules, and formats, allowing you to customize your learning experience to fit your busy lifestyle and unique preferences.",
  },
  {
    title: "Hands-On Projects",
    body:
      "Gain practical, hands-on experience through engaging projects and assignments that reinforce your learning and help you build a robust portfolio to showcase your skills to potential employers.",
  },
  {
    title: "Transformative Learning Journey",
    body:
      "Embark on a transformative learning journey with us, where expert-led instruction ensures you receive top-notch guidance. With flexible learning options, tailor your education to fit your lifestyle, ensuring convenience. Engage in hands-on projects, solidifying your skills and building a portfolio ready for the challenges of the industry.",
  },
  {
    title: "Better Understand Your Needs",
    body:
      "We prioritize understanding your unique learning needs, ensuring a tailored educational experience. Our approach starts with listening, delving deep into your goals, preferences, and challenges. Through comprehensive assessments and consultations, we craft personalized learning paths designed to maximize your potential and address your specific requirements. With us, you're not just another student; you're a valued partner on your journey towards mastery in software development.",
  },
  {
    title: "Data Collection and Usage",
    body:
      "At our software training company, we are committed to transparently outlining how we collect and utilize your personal information. From registration to course completion, we ensure that your data is collected responsibly and used solely for the purpose of enhancing your learning experience. Rest assured, your privacy is paramount to us, and we handle your information with the utmost care and respect.",
  },
  {
    title: "Cookie Usage and Tracking",
    body:
      "Our website may use cookies and similar tracking technologies to enhance your browsing experience and gather valuable insights into user behavior. These cookies allow us to personalize content, analyze site traffic, and optimize our services to better meet your needs. By continuing to use our site, you consent to the use of cookies as outlined in our privacy policy.",
  },
  {
    title: "Comprehensive Curriculum",
    body:
      "Gain access to a wide range of courses covering various programming languages, frameworks, and technologies, equipping you with diverse skills and knowledge essential for success in the field.",
  },
  {
    title: "Hands-On Experience",
    body:
      "Engage in practical, hands-on learning experiences through projects, labs, and assignments, allowing you to apply theoretical concepts to real-world scenarios and build a strong foundation for your career.",
  },
  {
    title: "Flexible Learning Options (Expanded)",
    body:
      "Enjoy the flexibility of online, on-demand, or in-person classes, accommodating diverse learning styles and schedules, empowering you to pursue your education while balancing other commitments.",
  },
  {
    title: "Career Support",
    body:
      "Receive guidance and support from career services professionals who offer resume reviews, interview preparation assistance, and job placement opportunities, helping you navigate the job market and launch a successful career in software development.",
  },
  {
    title: "Data Security and Protection",
    body:
      "We prioritize the security and protection of your personal information. Utilizing advanced encryption and security protocols, we ensure that your data is safeguarded against unauthorized access, disclosure, alteration, or destruction, providing you with peace of mind while you engage with our services.",
  },
  {
    title: "Commitment to Privacy",
    body:
      "At our software training company, safeguarding your privacy is our utmost priority. With robust encryption and stringent security measures, we ensure the protection of your personal information against unauthorized access, disclosure, or misuse. Your trust is paramount to us, and we are committed to maintaining the confidentiality and integrity of your data throughout your engagement with our services. Rest assured, your privacy rights are respected, and your information is handled responsibly in accordance with applicable laws and regulations. Thank you for entrusting us with your personal information. Should you have any questions or concerns about our privacy practices or this policy, please do not hesitate to contact us. We are here to address any inquiries and ensure your continued confidence in our commitment to protecting your privacy and providing a secure online experience.",
  },
];

export default function Privacy() {
  useRevealOnScroll();

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="privacy-page relative z-10">
        <section className="bg-white privacy-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl" data-reveal>
              <h1 className="premium-heading home-testimonial-heading privacy-title">
                Privacy{" "}
                <span className="home-testimonial-highlight font-serif italic text-blue-600">
                  Policy
                </span>
              </h1>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 privacy-body">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <p className="privacy-intro-copy" data-reveal>
              Learn how we collect, use, and protect your information at Coding
              Campuz.
            </p>
            <div className="privacy-grid">
              {sections.map((section) => (
                <article key={section.title} className="privacy-card" data-reveal>
                  <h2 className="privacy-section-title">{section.title}</h2>
                  <p className="privacy-section-copy">{section.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
