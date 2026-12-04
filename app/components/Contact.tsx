import { profile } from "@/data/profile";

// Sección final: pantalla negra completa, ya abierta (sin animación al scrollear)
export default function Contact() {
  const { headline, links } = profile.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex min-h-svh flex-col justify-between gap-16 bg-ink px-[clamp(20px,4vw,64px)] pb-8 pt-[clamp(88px,14vh,140px)] text-ivory"
    >
      {/* Arriba: etiqueta y título */}
      <div>
        <p className="mb-[clamp(32px,6vh,64px)] flex items-center gap-3 font-mono text-[13px] text-ivory/60 before:h-px before:w-7 before:bg-current">
          06 — Contacto
        </p>
        <h2
          id="contact-title"
          className="max-w-[12ch] text-[clamp(56px,11vw,200px)] font-medium leading-[0.92] tracking-[-0.06em]"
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
    </section>
  );
}
