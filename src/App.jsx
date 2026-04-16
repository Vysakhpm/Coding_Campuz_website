import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";
import PageSkeleton from "./components/PageSkeleton";
import ContactFloatingIcons from "./components/ContactFloatingIcons";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Programs = lazy(() => import("./pages/Programs"));
const Plans = lazy(() => import("./pages/Plans"));
const Outcomes = lazy(() => import("./pages/Outcomes"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Articles = lazy(() => import("./pages/Articles"));
const Contact = lazy(() => import("./pages/Contact"));
const CourseDetails = lazy(() => import("./pages/CourseDetails"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const JoinNow = lazy(() => import("./pages/JoinNow"));
const Admin = lazy(() => import("./pages/Admin"));

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ContactFloatingIcons />
      <Suspense fallback={<PageSkeleton />}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Navigate to="/index" replace />} />
            <Route path="/index" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:courseId" element={<CourseDetails />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/outcomes" element={<Outcomes />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<Articles />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/join-now" element={<JoinNow />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </PageTransition>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
