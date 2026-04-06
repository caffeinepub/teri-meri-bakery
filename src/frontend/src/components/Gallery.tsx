import { useState } from "react";
import { useRevealSection } from "../hooks/useScrollReveal";

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-1.dim_400x400.jpg",
    alt: "Fresh cake display",
    id: "g1",
  },
  {
    src: "/assets/generated/gallery-2.dim_400x400.jpg",
    alt: "Pastry assortment",
    id: "g2",
  },
  {
    src: "/assets/generated/gallery-3.dim_400x400.jpg",
    alt: "Custom designer cake",
    id: "g3",
  },
  {
    src: "/assets/generated/gallery-4.dim_400x400.jpg",
    alt: "Chocolate truffle",
    id: "g4",
  },
  {
    src: "/assets/generated/gallery-5.dim_400x400.jpg",
    alt: "Bakery interior",
    id: "g5",
  },
  {
    src: "/assets/generated/gallery-6.dim_400x400.jpg",
    alt: "Freshly baked bread",
    id: "g6",
  },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length,
    );
  const nextImage = () =>
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length,
    );

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef as React.RefObject<HTMLElement>}
        className="py-20 px-4"
        style={{ background: "oklch(var(--bakery-bg))" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="reveal text-sm font-semibold tracking-widest mb-2"
              style={{
                color: "oklch(var(--bakery-accent))",
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: "0.2em",
              }}
            >
              OUR GALLERY
            </p>
            <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl">
              A Feast for the
              <span style={{ color: "oklch(var(--bakery-accent))" }}>
                {" "}
                Eyes 📸
              </span>
            </h2>
            <p className="reveal section-subtitle mt-3">
              Insta-worthy moments, straight from our bakery kitchen!
            </p>
          </div>

          <div className="gallery-grid">
            {GALLERY_IMAGES.map((img, i) => (
              <button
                type="button"
                key={img.id}
                className="gallery-item reveal"
                style={{
                  height: i % 3 === 0 ? 280 : 230,
                  transitionDelay: `${i * 0.06}s`,
                  background: "none",
                  padding: 0,
                  border: "none",
                  cursor: "pointer",
                  display: "block",
                  width: "100%",
                }}
                onClick={() => openLightbox(i)}
                aria-label={`View ${img.alt}`}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="gallery-overlay">
                  <span aria-hidden="true">🔍</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <dialog
          className="lightbox"
          aria-label="Image lightbox"
          data-ocid="gallery.modal"
          open
          onKeyDown={(e) => e.key === "Escape" && closeLightbox()}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white text-3xl z-10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            data-ocid="gallery.close_button"
          >
            ×
          </button>

          <button
            type="button"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl z-10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label="Previous image"
            data-ocid="gallery.pagination_prev"
          >
            ‹
          </button>

          <img
            src={GALLERY_IMAGES[lightboxIndex].src}
            alt={GALLERY_IMAGES[lightboxIndex].alt}
          />

          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl z-10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
            data-ocid="gallery.pagination_next"
          >
            ›
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {lightboxIndex + 1} / {GALLERY_IMAGES.length}
          </div>
        </dialog>
      )}
    </>
  );
}
