import { useEffect, useRef } from "react";

export function useScrollReveal() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    // Observe the element itself + all children with .reveal class
    const revealEls = el.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    );
    for (const child of Array.from(revealEls)) {
      observer.observe(child);
    }
    if (
      el.classList.contains("reveal") ||
      el.classList.contains("reveal-left") ||
      el.classList.contains("reveal-right")
    ) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

export function useRevealSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const revealEls = entry.target.querySelectorAll(
              ".reveal, .reveal-left, .reveal-right",
            );
            let idx = 0;
            for (const el of Array.from(revealEls)) {
              const htmlEl = el as HTMLElement;
              htmlEl.style.transitionDelay = `${idx * 0.08}s`;
              htmlEl.classList.add("visible");
              idx++;
            }
          }
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return ref;
}
