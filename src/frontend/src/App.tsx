import { Toaster } from "@/components/ui/sonner";
import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import BestSellers from "./components/BestSellers";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Menu from "./components/Menu";
import Navbar from "./components/Navbar";
import Order from "./components/Order";
import Testimonials from "./components/Testimonials";
import WhatsAppButton from "./components/WhatsAppButton";

function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <div
      className={`loading-screen${visible ? "" : " fade-out"}`}
      aria-label="Loading Teri Meri Bakery"
      data-ocid="app.loading_state"
    >
      <div className="loading-spinner" aria-label="Bakery spinner">
        🍰
      </div>
      <div
        className="mt-4"
        style={{
          fontFamily: "'Parisienne', cursive",
          fontSize: "2rem",
          color: "oklch(var(--bakery-accent))",
        }}
      >
        Teri Meri Bakery
      </div>
      <div
        className="mt-2 loading-dots text-sm"
        style={{
          fontFamily: "'Poppins', sans-serif",
          color: "oklch(var(--bakery-muted))",
        }}
      >
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </div>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("bakery-dark-mode");
    if (stored !== null) return stored === "true";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });

  const [loading, setLoading] = useState(true);
  const [orderItem, setOrderItem] = useState<string | undefined>(undefined);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.setAttribute("data-theme", "dark");
    } else {
      html.removeAttribute("data-theme");
    }
    localStorage.setItem("bakery-dark-mode", String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleOrderFromMenu = useCallback((item?: string) => {
    setOrderItem(item);
    setTimeout(() => {
      const el = document.getElementById("order");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }, []);

  return (
    <>
      <LoadingScreen visible={loading} />
      <div style={{ visibility: loading ? "hidden" : "visible" }}>
        <Navbar
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((p) => !p)}
        />
        <main>
          <Hero onScrollTo={handleScrollTo} />
          <About />
          <Menu onScrollToOrder={handleOrderFromMenu} />
          <BestSellers onScrollToOrder={handleOrderFromMenu} />
          <Gallery />
          <Order initialItem={orderItem} />
          <Testimonials />
          <Location />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
      <Toaster position="top-center" richColors />
    </>
  );
}
