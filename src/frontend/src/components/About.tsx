import { useRevealSection } from "../hooks/useScrollReveal";

const STATS = [
  { icon: "⭐", value: "4.4", label: "Rating" },
  { icon: "💬", value: "300+", label: "Reviews" },
  { icon: "🍰", value: "Daily", label: "Fresh Bakes" },
  { icon: "💰", value: "₹200", label: "Onwards" },
];

export default function About() {
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  return (
    <section
      id="about"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-20 px-4"
      style={{ background: "oklch(var(--bakery-surface))" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p
            className="reveal text-sm font-semibold tracking-widest mb-2"
            style={{
              color: "oklch(var(--bakery-accent))",
              fontFamily: "'Poppins', sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            OUR STORY
          </p>
          <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
            Made with Love,
            <br />
            <span style={{ color: "oklch(var(--bakery-accent))" }}>
              Baked with Soul
            </span>
          </h2>

          {/* Brand Name in Script */}
          <div
            className="reveal mb-6 inline-block"
            style={{
              fontFamily: "'Parisienne', cursive",
              fontSize: "2.5rem",
              color: "oklch(var(--bakery-accent))",
            }}
          >
            Teri Meri Bakery
          </div>

          <p
            className="reveal text-lg leading-relaxed max-w-2xl mx-auto"
            style={{
              fontFamily: "'Poppins', sans-serif",
              color: "oklch(var(--bakery-muted))",
            }}
          >
            Teri Meri Bakery ek local favourite spot hai jahan har cake aur
            pastry fresh ingredients se banayi jaati hai. Har order mein hum
            pyaar aur quality dono serve karte hain — chahe birthday ho, wedding
            ho ya ek normal day ko special banana ho. 🎂
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="reveal stat-card">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div
                className="text-2xl font-extrabold mb-1"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "oklch(var(--bakery-accent))",
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-sm font-medium"
                style={{
                  color: "oklch(var(--bakery-muted))",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
