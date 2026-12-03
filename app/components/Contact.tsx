import { profile } from "@/data/profile";
import OpeningPanel from "./OpeningPanel";

export default function Contact() {
  const { headline, links } = profile.contact;

  return (
    <OpeningPanel id="contact" labelledBy="contact-title">
      <div className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] pb-8 pt-[clamp(88px,14vh,140px)]">
        {/* Arriba: etiqueta y "Hablemos." */}
        <div>
          <p className="mb-[clamp(32px,6vh,64px)] flex items-center gap-3 font-mono text-[13px] text-ivory/60 before:h-px before:w-7 before:bg-current">
            06 — Contacto
          </p>
          <h2
            id="contact-title"
            className="text-[clamp(64px,15vw,260px)] font-medium leading-[0.9] tracking-[-0.065em]"
          >
            {headline}
          </h2>
        </div>

        {/* Abajo: links y pie de página */}
        <div>
          <ul className="mb-[clamp(32px,8vh,80px)] flex flex-wrap gap-x-10 gap-y-3">
            {links.map((link) => {
              // Los links web abren pestaña nueva; el mail abre el programa de correo
              const external = link.url.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.url}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-baseline gap-3.5 border-b border-ivory/30 pb-1.5 text-[clamp(20px,2.2vw,32px)] tracking-[-0.02em] transition-colors duration-400 hover:border-ivory max-md:text-[17px]"
                  >
                    <small className="font-mono text-xs opacity-60">{link.label}</small>
                    <span>
                      {link.value} <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <footer className="flex justify-between gap-4 font-mono text-xs opacity-60 max-md:flex-col">
            <span>© {profile.name.full}</span>
            <span>Hecho con Next.js, TypeScript y Tailwind CSS</span>
          </footer>
        </div>
      </div>
    </OpeningPanel>
  );
}