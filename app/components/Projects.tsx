import Image from "next/image";
import { profile } from "@/data/profile";
import HorizontalScroll from "./HorizontalScroll";
import SectionLabel from "./SectionLabel";
import SectionTitle from "./SectionTitle";

// 1 -> "01"
const pad = (n: number) => String(n).padStart(2, "0");

const cardClass =
  "card relative flex h-[min(56svh,560px)] w-[clamp(280px,36vw,540px)] shrink-0 flex-col justify-between gap-4 overflow-hidden rounded-lg p-[clamp(20px,2.4vw,36px)] max-md:w-[78vw]";

export default function Projects() {
  const github = profile.contact.links.find((link) => link.label === "GitHub");

  return (
    <HorizontalScroll
      id="work"
      labelledBy="work-title"
      header={
        <div className="flex items-end justify-between gap-6 px-[clamp(20px,4vw,64px)]">
          <div>
            <SectionLabel number="04" text="Proyectos" />
            <SectionTitle id="work-title" lines={["Trabajo", "seleccionado."]} compact />
          </div>
          <p
            aria-hidden="true"
            className="mb-[clamp(24px,5vh,48px)] whitespace-nowrap font-mono text-[13px] text-muted max-md:hidden"
          >
            {pad(profile.projects.length)} proyectos
          </p>
        </div>
      }
    >
      {profile.projects.map((project, i) => (
        <a
          key={project.title}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cardClass} bg-ink text-ivory`}
        >
          {/* Número y flecha */}
          <div className="flex justify-between font-mono text-[13px] opacity-70">
            <span>{pad(i + 1)}</span>
            <span aria-hidden="true">↗</span>
          </div>

          {/* Dibujo del proyecto */}
          {project.image && (
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <Image
                src={project.image}
                alt={`Vista de ${project.title}`}
                width={400}
                height={260}
                className="h-full w-full object-contain"
              />
            </div>
          )}

          {/* Texto */}
          <div>
            <h3 className="mb-2.5 text-[clamp(28px,2.8vw,46px)] font-medium leading-[0.96] tracking-[-0.05em]">
              {project.title}
            </h3>
            <p className="mb-3.5 max-w-[32ch] text-base leading-normal opacity-80">{project.desc}</p>
            <div className="font-mono text-xs opacity-70">{project.stack.join(" · ")}</div>
          </div>
        </a>
      ))}

      {/* Tarjeta final: link a GitHub */}
      {github && (
        <a
          href={github.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cardClass} card--end items-start justify-center! border border-ink text-ink`}
        >
          <h3 className="text-[clamp(28px,2.8vw,46px)] font-medium leading-[0.96] tracking-[-0.05em]">
            Ver todo en GitHub ↗
          </h3>
        </a>
      )}
    </HorizontalScroll>
  );
}