import { useEffect, useRef, useState } from "react";
import { useRevealSection } from "../hooks/useScrollReveal";

const REVIEWS = [
  {
    id: "r1",
    text: "Best bakery in Ghaziabad! Cakes are super fresh aur itne tasty 😍 Har birthday pe yehi order karte hain!",
    name: "Priya Sharma",
    stars: 5,
    color: "#F3A0B8",
  },
  {
    id: "r2",
    text: "Chocolate Truffle was absolutely divine! Melt-in-mouth experience. Will order again next week 🤤",
    name: "Rahul Mehta",
    stars: 5,
    color: "#FAD1B4",
  },
  {
    id: "r3",
    text: "Custom cake for my wedding was perfect! So beautiful aur delicious 🎂 Everyone loved it at the reception!",
    name: "Neha Kapoor",
    stars: 5,
    color: "#C7D8F0",
  },
  {
    id: "r4",
    text: "Garlic bread + pastries = Sunday sorted! 😋 Affordable pricing aur quality bhi top-notch hai!",
    name: "Arjun Thakur",
    stars: 4,
    color: "#E5D4F0",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  useEffect(() => {
    if (paused) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % REVIEWS.length);
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused]);

  const prev = () => {
    setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length);
  };
  const next = () => {
    setCurrent((c) => (c + 1) % REVIEWS.length);
  };

  const visibleIndices = [
    (current - 1 + REVIEWS.length) % REVIEWS.length,
    current,
    (current + 1) % REVIEWS.length,
  ];

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="testimonials"
      className="py-20 px-4"
      style={{ background: "oklch(var(--bakery-surface))" }}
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
            WHAT PEOPLE SAY
          </p>
          <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl">
            Our Happy
            <span style={{ color: "oklch(var(--bakery-accent))" }}>
              {" "}
              Customers 💗
            </span>
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="reveal relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Cards */}
          <div className="hidden md:grid grid-cols-3 gap-5">
            {visibleIndices.map((idx, pos) => (
              <TestimonialCard
                key={REVIEWS[idx].id}
                review={REVIEWS[idx]}
                isCenter={pos === 1}
              />
            ))}
          </div>

          {/* Mobile: single card */}
          <div className="md:hidden">
            <TestimonialCard review={REVIEWS[current]} isCenter={true} />
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8 items-center">
            <button
              type="button"
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all hover:scale-110"
              style={{
                background: "oklch(var(--bakery-accent))",
                color: "oklch(var(--bakery-cream))",
              }}
              aria-label="Previous review"
              data-ocid="testimonials.pagination_prev"
            >
              ‹
            </button>

            {/* Dots */}
            {REVIEWS.map((review, i) => (
              <button
                type="button"
                key={review.id}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  background:
                    i === current
                      ? "oklch(var(--bakery-accent))"
                      : "oklch(var(--bakery-muted) / 0.35)",
                }}
                aria-label={`Go to review ${i + 1}`}
                data-ocid="testimonials.toggle"
              />
            ))}

            <button
              type="button"
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all hover:scale-110"
              style={{
                background: "oklch(var(--bakery-accent))",
                color: "oklch(var(--bakery-cream))",
              }}
              aria-label="Next review"
              data-ocid="testimonials.pagination_next"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  review,
  isCenter,
}: {
  review: (typeof REVIEWS)[0];
  isCenter: boolean;
}) {
  return (
    <div
      className="testimonial-card"
      style={{
        transform: isCenter ? "scale(1.03)" : "scale(0.96)",
        opacity: isCenter ? 1 : 0.72,
        transition: "transform 0.4s ease, opacity 0.4s ease",
        border: isCenter
          ? `2px solid ${review.color}`
          : "2px solid transparent",
      }}
    >
      {/* Quote mark */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: 20,
          fontSize: "4rem",
          lineHeight: 1,
          opacity: 0.15,
          fontFamily: "'Playfair Display', serif",
          color: "oklch(var(--bakery-accent))",
        }}
      >
        “
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            style={{
              color: n <= review.stars ? "#FFD700" : "#e0d0c0",
              fontSize: "1rem",
            }}
          >
            ★
          </span>
        ))}
      </div>

      <p
        className="text-sm leading-relaxed mb-5"
        style={{
          color: "oklch(var(--bakery-muted))",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        “{review.text}”
      </p>

      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ background: review.color }}
        >
          {review.name[0]}
        </div>
        <div>
          <div
            className="font-semibold text-sm"
            style={{
              color: "oklch(var(--bakery-text))",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {review.name}
          </div>
          <div
            className="text-xs"
            style={{
              color: "oklch(var(--bakery-muted))",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Verified Customer
          </div>
        </div>
      </div>
    </div>
  );
}
