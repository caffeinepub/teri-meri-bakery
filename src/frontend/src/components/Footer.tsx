const YEAR = new Date().getFullYear();
const WA_LINK = "https://wa.me/919716676769";

const QUICK_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Order", href: "#order" },
];

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function WaSvg() {
  return (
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
  );
}

function InstaSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Instagram"
    >
      <title>Instagram</title>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: "oklch(var(--bakery-text))",
        color: "oklch(var(--bakery-cream))",
        padding: "4rem 1rem 1rem",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Logo + Tagline */}
          <div>
            <div
              style={{
                fontFamily: "'Parisienne', cursive",
                fontSize: "2rem",
                color: "oklch(var(--bakery-accent))",
                lineHeight: 1.2,
                marginBottom: 4,
              }}
            >
              Teri Meri Bakery
            </div>
            <p
              className="text-sm mt-2 mb-4"
              style={{
                color: "oklch(var(--bakery-cream) / 0.65)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              Made with love ❤️ — Vijay Nagar, Ghaziabad
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{
                color: "oklch(var(--bakery-cream) / 0.5)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              Har din fresh bake, har bite mein pyaar.
              <br />🕒 9:00 AM – 10:00 PM Daily
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm font-bold tracking-widest mb-5"
              style={{
                color: "oklch(var(--bakery-accent))",
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: "0.15em",
              }}
            >
              QUICK LINKS
            </h4>
            <ul className="flex flex-col gap-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm hover:text-primary transition-colors"
                    style={{
                      color: "oklch(var(--bakery-cream) / 0.7)",
                      fontFamily: "'Poppins', sans-serif",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h4
              className="text-sm font-bold tracking-widest mb-5"
              style={{
                color: "oklch(var(--bakery-accent))",
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: "0.15em",
              }}
            >
              CONTACT US
            </h4>
            <div
              className="flex flex-col gap-2 text-sm mb-6"
              style={{
                color: "oklch(var(--bakery-cream) / 0.65)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <p>
                📍 Besides Shankar Book Depo, Christian Nagar, Vijay Nagar,
                Ghaziabad UP 201009
              </p>
              <a
                href="tel:+919716676769"
                style={{
                  color: "oklch(var(--bakery-accent))",
                  textDecoration: "none",
                }}
              >
                📞 +91 97166 76769
              </a>
            </div>

            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(255,255,255,0.1)" }}
                aria-label="Follow us on Instagram"
                data-ocid="footer.link"
              >
                <InstaSvg />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(37, 211, 102, 0.2)" }}
                aria-label="Chat on WhatsApp"
                data-ocid="footer.link"
              >
                <WaSvg />
              </a>
            </div>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{
            borderColor: "rgba(255,255,255,0.08)",
            color: "oklch(var(--bakery-cream) / 0.4)",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          <span>© {YEAR} Teri Meri Bakery. All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "oklch(var(--bakery-cream) / 0.4)",
              textDecoration: "none",
            }}
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
