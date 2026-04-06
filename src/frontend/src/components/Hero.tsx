import { useRevealSection } from "../hooks/useScrollReveal";

const PARTICLES = [
  { emoji: "🍰", left: "8%", delay: "0s", dur: "8s", id: "p1" },
  { emoji: "🧁", left: "18%", delay: "1.5s", dur: "10s", id: "p2" },
  { emoji: "🍪", left: "28%", delay: "3s", dur: "9s", id: "p3" },
  { emoji: "🎂", left: "55%", delay: "0.8s", dur: "11s", id: "p4" },
  { emoji: "🍰", left: "70%", delay: "2.2s", dur: "7.5s", id: "p5" },
  { emoji: "🧁", left: "85%", delay: "4s", dur: "9.5s", id: "p6" },
  { emoji: "🍪", left: "93%", delay: "1s", dur: "8.5s", id: "p7" },
];

interface HeroProps {
  onScrollTo: (id: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  const addRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
    btn.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  };

  return (
    <section
      id="hero"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="hero-gradient relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10"
    >
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        >
          {p.emoji}
        </span>
      ))}

      <div className="max-w-6xl mx-auto w-full px-4 flex flex-col md:flex-row items-center gap-10 relative z-10">
        <div className="flex-1 reveal-left">
          <div className="glass-card p-8 md:p-10 max-w-lg">
            <div className="mb-3 flex items-center gap-2">
              <span className="badge-best">⭐ 4.4 Rating</span>
              <span className="badge-hot">🔥 Trending</span>
            </div>
            <h1
              className="section-title text-3xl sm:text-4xl lg:text-5xl mb-3"
              style={{
                fontFamily:
                  "'Playfair Display', 'PlayfairDisplay', Georgia, serif",
              }}
            >
              Freshly Baked
              <br />
              <span style={{ color: "oklch(var(--bakery-accent))" }}>
                Happiness
              </span>
              , Just for You 🍰
            </h1>
            <p
              className="text-lg mb-2"
              style={{
                fontFamily: "'Poppins', sans-serif",
                color: "oklch(var(--bakery-muted))",
                fontStyle: "italic",
              }}
            >
              जहाँ हर bite में प्यार है ❤️
            </p>
            <p
              className="text-sm mb-6"
              style={{
                color: "oklch(var(--bakery-muted))",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              📍 Vijay Nagar, Ghaziabad &nbsp;•&nbsp; 🕒 9AM–10PM Daily
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-bakery"
                onClick={(e) => {
                  addRipple(e);
                  onScrollTo("order");
                }}
                data-ocid="hero.primary_button"
              >
                🛒 Order Now
              </button>
              <button
                type="button"
                className="btn-bakery btn-outline"
                onClick={(e) => {
                  addRipple(e);
                  onScrollTo("menu");
                }}
                data-ocid="hero.secondary_button"
                style={{
                  color: "oklch(var(--bakery-accent))",
                  borderColor: "oklch(var(--bakery-accent))",
                }}
              >
                🍰 View Menu
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center reveal-right">
          <div className="float-anim" style={{ maxWidth: 520 }}>
            <img
              src="/assets/generated/hero-bg.dim_1200x700.jpg"
              alt="Teri Meri Bakery – beautiful cakes and pastries"
              className="w-full h-auto object-cover"
              style={{
                borderRadius: "28px",
                boxShadow: "0 20px 60px rgba(199, 144, 122, 0.35)",
                maxHeight: 420,
              }}
              loading="eager"
            />
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60"
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: "0.75rem",
          color: "oklch(var(--bakery-text))",
        }}
      >
        <span>Scroll to explore</span>
        <span
          style={{
            animation: "floatAnim 1.5s ease-in-out infinite",
            display: "inline-block",
          }}
        >
          ↓
        </span>
      </div>
    </section>
  );
}
