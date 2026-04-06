import { useState } from "react";
import { useScrolled } from "../hooks/useScrolled";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Order", href: "#order" },
];

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export default function Navbar({ darkMode, onToggleDark }: NavbarProps) {
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`navbar${scrolled ? " scrolled" : ""}`}
      data-ocid="nav.panel"
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <button
          type="button"
          className="flex flex-col items-start cursor-pointer select-none"
          onClick={() => handleNav("#hero")}
          aria-label="Teri Meri Bakery – go to home"
          data-ocid="nav.link"
        >
          <span
            style={{
              fontFamily: "'Parisienne', cursive",
              fontSize: "1.55rem",
              lineHeight: 1.1,
              color: "oklch(var(--bakery-accent))",
              display: "block",
            }}
          >
            Teri Meri
          </span>
          <span
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.25em",
              color: "oklch(var(--bakery-muted))",
              lineHeight: 1,
              display: "block",
            }}
          >
            BAKERY
          </span>
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="px-4 py-2 rounded-pill text-sm font-semibold transition-all duration-200 hover:bg-primary/10 hover:text-primary"
              style={{ fontFamily: "'Poppins', sans-serif" }}
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            type="button"
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-200 hover:bg-primary/10"
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            data-ocid="nav.toggle"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-primary/10 transition-all"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            data-ocid="nav.toggle"
          >
            <span
              className="block w-5 h-0.5 transition-all duration-300"
              style={{
                background: "oklch(var(--bakery-text))",
                transform: menuOpen ? "translateY(4px) rotate(45deg)" : "",
              }}
            />
            <span
              className="block w-5 h-0.5 transition-all duration-300"
              style={{
                background: "oklch(var(--bakery-text))",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-0.5 transition-all duration-300"
              style={{
                background: "oklch(var(--bakery-text))",
                transform: menuOpen ? "translateY(-4px) rotate(-45deg)" : "",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden absolute left-4 right-4 top-full mt-2 glass-card p-4 flex flex-col gap-2"
          data-ocid="nav.panel"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNav(link.href)}
              className="text-left px-4 py-3 rounded-xl font-semibold text-sm hover:bg-primary/10 transition-all"
              style={{ fontFamily: "'Poppins', sans-serif" }}
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
