import { useRevealSection } from "../hooks/useScrollReveal";

export default function Location() {
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  return (
    <section
      id="location"
      ref={sectionRef as React.RefObject<HTMLElement>}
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
            FIND US
          </p>
          <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl">
            Visit Us
            <span style={{ color: "oklch(var(--bakery-accent))" }}>
              {" "}
              Today 📍
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Info Card */}
          <div className="reveal glass-card p-8 flex flex-col gap-5">
            <h3
              className="text-xl font-bold mb-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "oklch(var(--bakery-accent))",
              }}
            >
              Teri Meri Bakery
            </h3>

            <InfoRow icon="📍" label="Address">
              Besides Shankar Book Depo, Christian Nagar,
              <br />
              Vijay Nagar, Ghaziabad, UP 201009
            </InfoRow>

            <InfoRow icon="📞" label="Phone">
              <a
                href="tel:+919716676769"
                style={{
                  color: "oklch(var(--bakery-accent))",
                  textDecoration: "none",
                }}
              >
                +91 97166 76769
              </a>
            </InfoRow>

            <InfoRow icon="⏰" label="Hours">
              Open Daily: 9:00 AM – 10:00 PM
              <br />
              <span
                className="text-sm"
                style={{ color: "oklch(var(--bakery-accent))" }}
              >
                • Everyday, no holidays!
              </span>
            </InfoRow>

            <InfoRow icon="⭐" label="Rating">
              4.4 ⭐ (300+ Happy Customers)
            </InfoRow>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919716676769"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bakery mt-2 text-center justify-center"
              style={{
                background: "#25D366",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
              }}
              data-ocid="location.primary_button"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                role="img"
                aria-label="WhatsApp"
              >
                <title>WhatsApp</title>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Map */}
          <div
            className="reveal"
            style={{ borderRadius: 24, overflow: "hidden", minHeight: 350 }}
          >
            <iframe
              title="Teri Meri Bakery Location"
              src="https://maps.google.com/maps?q=Christian+Nagar+Vijay+Nagar+Ghaziabad+UP&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xl mt-0.5">{icon}</span>
      <div>
        <div
          className="text-xs font-bold tracking-wider mb-0.5"
          style={{
            color: "oklch(var(--bakery-accent))",
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: "0.1em",
          }}
        >
          {label.toUpperCase()}
        </div>
        <div
          className="text-sm leading-relaxed"
          style={{
            color: "oklch(var(--bakery-muted))",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
