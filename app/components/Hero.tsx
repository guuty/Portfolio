"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { profile } from "@/data/profile";

// Clases compartidas por el nombre negro y su copia blanca
const nameClass =
  "pointer-events-none absolute inset-0 m-0 flex items-center justify-between whitespace-nowrap px-[2.2vw] " +
  "text-[clamp(64px,12.5vw,220px)] font-medium leading-[0.96] tracking-[-0.065em] " +
  "max-md:flex-col max-md:items-stretch max-md:justify-center max-md:gap-[34svh] max-md:text-[18vw]";

// Una palabra partida en letras, para que cada una suba con un pequeño retraso
function Word({ word, side }: { word: string; side: "first" | "last" }) {
  return (
    <span
      data-side={side}
      className={`-mb-[.12em] inline-block overflow-hidden pr-[.07em] pb-[.12em] will-change-transform ${
        side === "first" ? "max-md:self-start" : "max-md:self-end"
      }`}
    >
      {Array.from(word).map((letter, i) => (
        <span
          key={i}
          className="letter"
          style={{ "--i": i, "--base": side === "first" ? ".35s" : ".5s" } as CSSProperties}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const { first, last } = profile.name;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const clips = section.querySelectorAll<HTMLElement>("[data-clip]");
    const firsts = section.querySelectorAll<HTMLElement>('[data-side="first"]');
    const lasts = section.querySelectorAll<HTMLElement>('[data-side="last"]');
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ticking = false;

    function update() {
      ticking = false;
      // p = cuánto avanzaste dentro de la sección (0 a 1)
      const range = section!.offsetHeight - stage!.offsetHeight;
      const raw = range > 0 ? -section!.getBoundingClientRect().top / range : 0;
      const p = reduce.matches ? 0 : Math.min(1, Math.max(0, raw));
      const r = (1 - p) ** 3; // curva: arranca rápido y frena suave

      const clip = `inset(${22 * r}% ${33 * r}% round ${8 * r}px)`;
      clips.forEach((n) => (n.style.clipPath = clip));

      if (photoRef.current) {
        photoRef.current.style.transform = `scale(${1 + 0.18 * r}) translateY(${-4 * p}%)`;
      }

      const dx = 60 * (1 - r); // los apellidos se abren hacia los costados
      firsts.forEach((w) => (w.style.transform = `translateX(${-dx}vw)`));
      lasts.forEach((w) => (w.style.transform = `translateX(${dx}vw)`));
    }

    // Como mucho una actualización por cuadro de pantalla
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

    // Limpieza: desenganchamos los eventos (el "-=" de C#)
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", request);
    };
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative h-[200svh] max-md:h-[170svh]">
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        {/* Foto recortada */}
        <div data-clip className="absolute inset-0 [clip-path:inset(22%_33%_round_8px)]">
          <div
            ref={photoRef}
            className="absolute inset-x-0 -top-[2%] h-[108%] will-change-transform"
            style={{ transform: "scale(1.18)" }}
          >
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              fill
              sizes="(max-aspect-ratio: 16/10) 175vh, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[50%_45%]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-45% to-black/45" />
        </div>

        {/* Nombre en negro (el que leen los lectores de pantalla) */}
        <h1 className={`${nameClass} text-ink`}>
          <span className="sr-only">
            {first} {last}
          </span>
          <span aria-hidden="true" className="contents">
            <Word word={first} side="first" />
            <Word word={last} side="last" />
          </span>
        </h1>

        {/* Copia en blanco, recortada igual que la foto */}
        <div data-clip aria-hidden="true" className="absolute inset-0 [clip-path:inset(22%_33%_round_8px)]">
          <div className={`${nameClass} text-white`}>
            <Word word={first} side="first" />
            <Word word={last} side="last" />
          </div>
        </div>
      </div>
    </section>
  );
}