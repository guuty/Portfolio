"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Motor reutilizable: scroll vertical -> movimiento horizontal del contenido
export default function HorizontalScroll({
  id,
  labelledBy,
  header,
  children,
}: {
  id: string;
  labelledBy: string;
  header: ReactNode; // lo que va arriba (título)
  children: ReactNode; // lo que se mueve (tarjetas)
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!section || !stage || !track || !bar) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let distance = 0;
    let ticking = false;

    // Calcula cuánto hay que mover y le da a la sección el alto necesario
    function layout() {
      if (reduce.matches) {
        section!.style.height = "";
        distance = 0;
        return;
      }
      distance = Math.max(0, track!.scrollWidth - window.innerWidth);
      section!.style.height = `${stage!.offsetHeight + distance}px`;
    }

    function update() {
      ticking = false;
      if (reduce.matches) {
        track!.style.transform = "";
        return;
      }
      const range = section!.offsetHeight - stage!.offsetHeight;
      const p = range > 0 ? clamp(-section!.getBoundingClientRect().top / range) : 0;
      track!.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      bar!.style.transform = `scaleX(${p})`;
    }

    function request() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    // Si cambia el tamaño de la ventana, hay que volver a medir
    function onResize() {
      layout();
      request();
    }

    layout();
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <section ref={sectionRef} id={id} aria-labelledby={labelledBy} className="relative">
      <div
        ref={stageRef}
        className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-[clamp(96px,16vh,180px)]"
      >
        {header}

        <div
          ref={trackRef}
          className="flex w-max gap-[clamp(16px,2vw,28px)] px-[clamp(20px,4vw,64px)] will-change-transform motion-reduce:w-auto motion-reduce:flex-wrap"
        >
          {children}
        </div>

        {/* Barra de progreso */}
        <div
          aria-hidden="true"
          className="mx-[clamp(20px,4vw,64px)] mt-[clamp(24px,5vh,48px)] h-px bg-line motion-reduce:hidden"
        >
          <span
            ref={barRef}
            className="block h-full origin-left bg-ink"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}