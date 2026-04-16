export default function Hero() {
  return (
    <section
      id="home"
      className="hero hero-banner relative isolate flex items-center justify-center overflow-hidden"
    >
      <video className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content hero-banner-content w-full">
        <div className="hero-banner-inner">
          <h1 className="hero-banner-title reveal" data-reveal>
            Best Software Training Institute In Kochi
          </h1>
          <div className="hero-banner-tags reveal" data-reveal data-delay="1">
            <span className="hero-banner-tag">Placement Ready</span>
            <span className="hero-banner-tag">Industry Projects</span>
            <span className="hero-banner-tag">Career Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
