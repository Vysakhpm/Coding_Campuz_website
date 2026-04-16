import Navbar from "../components/Navbar";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

export default function GalleryPage() {
  useRevealOnScroll();

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grad-soft"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10">
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
