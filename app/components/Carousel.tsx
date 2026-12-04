"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Motor reutilizable: fila de tarjetas que se desliza de costado
// (con el dedo, el trackpad, el teclado o las flechas). Bajar la página sigue bajando.
export default function Carousel({
  id,
  labelledBy,
  header,
  children,
}: {
  id: string;
  labelledBy: string;
  header: ReactNode; // lo que va arriba (título)
  children: ReactNode; // las tarjetas
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const track = trackRef.current;
    const bar = barRef.current;
    if (!track || !bar) return;
    let ticking = false;

    // Actualiza la barra de progreso y habilita/deshabilita las flechas
    function update() {
      ticking = false;
      const max = track!.scrollWidth - track!.clientWidth;
      const left = track!.scrollLeft;
      bar!.style.transform = `scaleX(${max > 0 ? left / max : 1})`;
      setCanPrev(left > 4);
      setCanNext(left < max - 4);
    }

    function request() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    update();
    track.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      track.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  // Avanza o retrocede una tarjeta
  function go(direction: 1 | -1) {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  }

  const arrowClass =
    "grid size-11 place-items-center rounded-full border border-ink text-lg transition-colors duration-300 " +
    "hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-25";

  return (
    <section id={id} aria-labelledby={labelledBy} className="py-[clamp(96px,16vh,180px)]">
      {header}

      {/* La fila: se desliza de costado y cada tarjeta "encastra" al soltar */}
      <div
        ref={trackRef}
        role="region"
        aria-label="Proyectos: deslizá de costado para ver más"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-[clamp(16px,2vw,28px)] overflow-x-auto overscroll-x-contain scroll-px-[clamp(20px,4vw,64px)] px-[clamp(20px,4vw,64px)] pb-2 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {/* Barra de progreso y flechas */}
      <div className="mx-[clamp(20px,4vw,64px)] mt-[clamp(24px,5vh,48px)] flex items-center gap-6">
        <div aria-hidden="true" className="h-px flex-1 bg-line">
          <span ref={barRef} className="block h-full origin-left bg-ink" style={{ transform: "scaleX(0)" }} />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} disabled={!canPrev} aria-label="Proyecto anterior" className={arrowClass}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => go(1)} disabled={!canNext} aria-label="Proyecto siguiente" className={arrowClass}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
