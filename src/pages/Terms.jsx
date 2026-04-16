import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

const sections = [
  {
    title: "Cancellation Policy",
    body:
      "If you are not satisfied with our services, you have the liberty to cancel your admission. Cancellation requests will not be eligible for refund, however the admission can be cancelled.",
  },
  {
    title: "Refund Policy",
    body:
      "Course fees and admission fees once paid are not refundable under any circumstances.",
  },
  {
    title: "Late Payment Fee Policy",
    body:
      "A late payment fee of Rs.100 per day may be charged for each day that the payment is delayed after 3 days of the due date. After 20 days of non-payment, S Technologies Coding Campuz reserves the right to suspend or terminate services. Continued failure to settle outstanding fees may result in legal action to recover unpaid balances, including the cost of collection.",
  },
  {
    title: "Use of Content",
    body:
      "All content, including logos, brands, and materials on this Website, are either owned or used under license by S Technologies. Unauthorized use of these materials is strictly prohibited. You may not sell, modify, reproduce, display, distribute, or otherwise use the content for any public or commercial purpose without written permission from S Technologies.",
  },
  {
    title: "Acceptable Website Use",
    body:
      "Security Rules: Visitors are prohibited from violating the security of the Website, including unauthorized access, probing, interference with services, and sending unsolicited electronic mail. General Rules: Visitors may not use the Website to transmit material that violates laws, infringes on intellectual property rights, or is defamatory, obscene, or hateful.",
  },
  {
    title: "Indemnity",
    body:
      "Users agree to indemnify and hold harmless S Technologies, its officers, directors, employees, and agents from any claims, actions, liabilities, losses, or damages arising from their use of the Website or breach of these terms.",
  },
  {
    title: "Liability",
    body:
      "S Technologies, its group companies, directors, officers, or employees shall not be liable for any direct, indirect, incidental, consequential, or exemplary damages resulting from the use of the Website. This includes damages arising from interruption, suspension, or termination of service, or from third-party conduct on the service.",
  },
  {
    title: "Disclaimer of Consequential Damages",
    body:
      "S Technologies and associated entities mentioned on the Website shall not be liable for any damages, including incidental and consequential damages, resulting from the use or inability to use the Website and its materials, whether based on warranty, contract, or tort.",
  },
  {
    title: "Acknowledgement",
    body:
      "By accessing or using the S Technologies Coding Campuz website, you acknowledge that you have read, understood, and agreed to these Terms and Conditions. If you have any questions or concerns, please contact us.",
  },
];

export default function Terms() {
  useRevealOnScroll();

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="terms-page relative z-10">
        <section className="bg-white terms-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl" data-reveal>

              <h1 className="premium-heading home-testimonial-heading terms-title">
                Terms and{" "}
                <span className="home-testimonial-highlight font-serif italic text-blue-600">
                  Conditions
                </span>
              </h1>

            </div>
          </div>
        </section>

        <section className="bg-slate-50 terms-body">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <p className="terms-intro-copy" data-reveal>
              This page outlines the Terms and Conditions governing the use of
              Coding Campuz website ("the Website"). By accessing or using the
              Website, you agree to abide by these Terms and Conditions. If you
              do not agree with any part of these terms, kindly refrain from
              using the Website.
            </p>            <div className="terms-grid">
              {sections.map((section) => (
                <article key={section.title} className="terms-card" data-reveal>
                  <h2 className="terms-section-title">{section.title}</h2>
                  <p className="terms-section-copy">{section.body}</p>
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




