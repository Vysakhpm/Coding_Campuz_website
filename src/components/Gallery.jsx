import { useEffect, useState } from "react";
import { buttonBase, buttonVariants } from "../utils/ui";

const imageItems = [

  "/assets/images/910.jpeg",
  "/assets/images/candidate1.1.PNG",
  "/assets/images/candidate1.2.PNG",
  "/assets/images/candidate1.3.PNG",
  "/assets/images/candidate1.4.PNG",
  "/assets/images/candidate1.5.PNG",
  "/assets/images/candidate1.6.PNG",
  "/assets/images/candidate1.7.PNG",
  "/assets/images/candidate1.8.PNG",
  "/assets/images/candidate7.jpeg",
  "/assets/images/g1.jpeg",
  "/assets/images/g12.jpeg",
 "/assets/images/g14.jpeg",
  "/assets/images/g15.jpeg",
  "/assets/images/g2.jpeg",
  "/assets/images/g3.jpeg",

  "/assets/images/g9.jpeg",
  "/assets/images/img1.jpg",
  
  "/assets/images/img10.jpeg",
  "/assets/images/img11.jpeg",
  "/assets/images/img111.jpeg",
  "/assets/images/img12.jpeg",
  "/assets/images/img13.jpeg",
  "/assets/images/img14.jpeg",
  "/assets/images/img15.jpeg",
  "/assets/images/img16.jpeg",
  "/assets/images/img17.jpeg",
  "/assets/images/img2.jpg",
  "/assets/images/img2.png",
  "/assets/images/img3.jpg",
  "/assets/images/img3.png",
  "/assets/images/img4.jpg",
  "/assets/images/img4.png",
  "/assets/images/img5.jpg",
  "/assets/images/img5.png",
  "/assets/images/img6.jpg",
  "/assets/images/img6.png",
  "/assets/images/img7.jpg",
  "/assets/images/img7.png",
  "/assets/images/img8.jpg",
  "/assets/images/img8.png",
  "/assets/images/img9.jpeg",
  "/assets/images/img9.jpg",
  "/assets/images/img9.png",
  "/assets/images/onam1.png",
  "/assets/images/onam2.jpeg",
  "/assets/images/onam2.png",
  "/assets/images/onam3.jpeg",
  "/assets/images/onam3.png",
  "/assets/images/s_img1.png",
  "/assets/images/STUDENTS.jpg",
  "/assets/images/STUDENTS2.jpg",
  "/assets/images/WhatsApp Image 2024-01-04 at 1.38.23 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.15.21 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.15.23 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.15.24 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.15.26 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.15.27 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.15.29 PM.jpeg",
  "/assets/images/WhatsApp Image 2024-08-31 at 3.22.08 PM.jpeg",
  
];


const categories = [
  { id: "all", label: "All" },
  { id: "training", label: "Training Session" },
  { id: "candidates", label: "Candidates" },
  { id: "celebrations", label: "Office Celebrations" },
];

const videoItems = [
  {
    src: "/videos/christmas_celibration23,2.mp4",
    title: "Office celebrations",
    category: "celebrations",
  },
];

const formatAlt = (path) => {
  const fileName = path.split("/").pop() || "Gallery item";
  return fileName
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const encodeSrc = (path) => (path ? encodeURI(path) : "");

const getDedupKey = (path) => {
  const fileName = decodeURIComponent(path).split("/").pop() || "";
  return fileName.toLowerCase().replace(/\.[a-z0-9]+$/i, "");
};

const getCategory = (path) => {
  const fileName = decodeURIComponent(path).split("/").pop() || "";
  const normalized = fileName.toLowerCase();

  if (normalized.startsWith("candidate")) return "candidates";
  if (normalized.startsWith("celebrations") || normalized.startsWith("onam")) {
    return "celebrations";
  }

  const imgMatch = normalized.match(/^img(\d+)/);
  if (imgMatch) {
    const imgNumber = Number(imgMatch[1]);
    if ([9, 10, 11, 12, 13, 14, 30, 31, 32, 33, 34, 35, 36, 111].includes(imgNumber)) {
      return "celebrations";
    }
  }

  if (normalized.startsWith("whatsapp image 2024-08-31")) {
    return "celebrations";
  }

  if (
    normalized.includes("training") ||
    normalized.includes("student") ||
    normalized.includes("students") ||
    normalized.includes("whatsapp") ||
    normalized.startsWith("g") ||
    normalized.startsWith("img") ||
    normalized.startsWith("s_img") ||
    normalized.startsWith("sample_img") ||
    normalized.startsWith("work") ||
    normalized.startsWith("home")
  ) {
    return "training";
  }

  return "other";
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxSrc, setLightboxSrc] = useState("");
  const galleryItems = imageItems.map((src) => ({
    src,
    category: getCategory(src),
  }));
  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);
  const filteredVideos =
    activeCategory === "all"
      ? videoItems
      : videoItems.filter((video) => video.category === activeCategory);
  const uniqueItems = (() => {
    const seen = new Set();
    return filteredItems.filter((item) => {
      const key = getDedupKey(item.src);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  })();
  const videoSideItems = uniqueItems.slice(0, 6);
  useEffect(() => {
    const items = document.querySelectorAll("#gallery [data-reveal]");
    items.forEach((item) => item.classList.add("is-visible"));
  }, [activeCategory, uniqueItems.length, filteredVideos.length]);

  return (
    <section id="gallery" className="gallery py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-10 flex items-center justify-between gap-6 max-lg:flex-col max-lg:items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-purple/10 px-[0.9rem] py-[0.35rem] text-sm font-semibold text-purple gallery-kicker">
              <span className="gallery-kicker-icon" aria-hidden="true" />
              Gallery
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl tracking-[-0.01em] gallery-heading">
              Campus moments and learning highlights.
            </h2>
          </div>
          <p className="max-w-[520px] text-muted">
            Browse every photo and video asset used across our programs, events,
            and learning spaces.
          </p>
        </div>
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`${buttonBase} ${
                activeCategory === category.id
                  ? buttonVariants.gradient
                  : buttonVariants.outline
              } !px-5 !py-2 text-sm`}
              aria-pressed={activeCategory === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>
        {filteredVideos.length > 0 && (
          <div className="mb-12">
                        <div className="gallery-video-layout">
              <div className="grid gap-3" data-reveal>
                <div className="gallery-item gallery-video">
                  <video
                    className="gallery-media"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                  >
                    <source src={encodeSrc(filteredVideos[0].src)} type="video/mp4" />
                  </video>
                </div>
                <p className="text-sm text-muted">{filteredVideos[0].title}</p>
              </div>
              <div className="gallery-video-side-grid" data-reveal>
                {videoSideItems.map((item) => (
                  <div
                    key={item.src}
                    className="gallery-item gallery-video-side"
                    onClick={() => setLightboxSrc(item.src)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        setLightboxSrc(item.src);
                      }
                    }}
                  >
                    <img
                      src={encodeSrc(item.src)}
                      alt={formatAlt(item.src)}
                      loading="lazy" decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div>
          <div className="gallery-grid">
            {uniqueItems.map((item) => (
              <div
                key={item.src}
                className="gallery-item reveal"
                data-reveal
                onClick={() => setLightboxSrc(item.src)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setLightboxSrc(item.src);
                  }
                }}
              >
                <img
                  src={encodeSrc(item.src)}
                  alt={formatAlt(item.src)}
                  loading="lazy" decoding="async"
                />
                <div className="gallery-overlay">
                  <span>View Image</span>
                </div>
              </div>
            ))}
          </div>
          {uniqueItems.length === 0 && (
            <p className="mt-6 text-sm text-muted">
              No images found for this category yet.
            </p>
          )}
        </div>
      </div>
      <div
        className={`lightbox${lightboxSrc ? " is-open" : ""}`}
        onClick={() => setLightboxSrc("")}
        role="dialog"
        aria-modal="true"
        aria-hidden={!lightboxSrc}
      >
        <img
          id="lightbox-img"
          src={encodeSrc(lightboxSrc)}
          alt={lightboxSrc ? formatAlt(lightboxSrc) : "Gallery full view"}
          onClick={(event) => event.stopPropagation()}
        />
      </div>
    </section>
  );
}


















