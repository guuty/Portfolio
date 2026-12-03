"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Envuelve contenido y le agrega la clase "in" cuando entra en pantalla.
// El estilo de la animación lo decide la clase que le pases (por ejemplo "fade").
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number; // milisegundos de espera antes de animar
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("in");
        // Si salió por abajo (scrolleaste para arriba), se resetea para animar de nuevo
        else if (entry.boundingClientRect.top > 0) el.classList.remove("in");
      },
      { threshold: 0.15 }, // se activa cuando se ve el 15 %
    );

    observer.observe(el);
    return () => observer.disconnect(); // limpieza
  }, []);

  return (
    <div ref={ref} className={className} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}