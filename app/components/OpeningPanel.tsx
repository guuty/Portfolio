"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Motor: un panel oscuro que se abre hasta llenar la pantalla a medida que scrolleás
export default function OpeningPanel({
  id,
  labelledBy,
  children,
}: {
  id: string;
  labelledBy: string;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const panel = panelRef.current;
    if (!section || !stage || !panel) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let ticking = false;

    function update() {
      ticking = false;
      const range = section!.offsetHeight - stage!.offsetHeight;
      // Con movimiento reducido, el panel ya aparece abierto
      const p = reduce.matches ? 1 : range > 0 ? clamp(-section!.getBoundingClientRect().top / range) : 1;
      const r = (1 - clamp(p * 1.6)) ** 3; // termina de abrirse antes del final
      const mobile = window.innerWidth < 768;
      const y = (mobile ? 10 : 14) * r;
      const x = (mobile ? 6 : 22) * r;
      panel!.style.clipPath = `inset(${y}% ${x}% round ${8 * r}px)`;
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
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={labelledBy}
      className="relative h-[170svh] motion-reduce:h-auto"
    >
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <div
          ref={panelRef}
          className="absolute inset-0 bg-ink text-ivory [clip-path:inset(14%_22%_round_8px)] max-md:[clip-path:inset(10%_6%_round_8px)]"
        >
          {children}
        </div>
      </div>
    </section>
  );
}