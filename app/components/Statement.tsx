"use client";

import { useEffect, useRef } from "react";

// Frase que se "enciende" palabra por palabra a medida que scrolleás
export default function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const p = ref.current;
    if (!p) return;

    const spans = p.querySelectorAll<HTMLElement>("[data-word]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let ticking = false;

    function update() {
      ticking = false;
      if (reduce.matches) {
        spans.forEach((s) => (s.style.opacity = "1"));
        return;
      }
      const rect = p!.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 = la frase recién asoma abajo, 1 = ya la recorriste
      const progress = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.35));
      const lit = spans.length * progress; // cuántas palabras van encendidas
      spans.forEach((s, i) => (s.style.opacity = String(0.14 + 0.86 * clamp(lit - i))));
    }

    function request() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduce.addEventListener("change", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", request);
    };
  }, []);

  return (
    <p
      ref={ref}
      className="max-w-[22ch] text-[clamp(30px,4.4vw,72px)] font-medium leading-[1.06] tracking-[-0.04em]"
    >
      {words.map((word, i) => (
        <span key={i} data-word className="opacity-[.14] transition-opacity duration-250 ease-linear">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}