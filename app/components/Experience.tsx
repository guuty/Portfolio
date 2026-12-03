import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="px-[clamp(20px,4vw,64px)] py-[clamp(96px,16vh,180px)]"
    >
      <SectionLabel number="02" text="Experiencia" />
      <SectionTitle id="experience-title" lines={["Experiencia", "en el terreno."]} />

      <ul>
        {profile.experience.map((job) => (
          <li key={`${job.org}-${job.role}`}>
            <Reveal className="reveal-line grid grid-cols-[160px_minmax(0,1fr)_auto] items-start gap-8 py-7 max-md:grid-cols-1 max-md:gap-4">
              {/* Período */}
              <span className="font-mono text-[13px] text-muted">{job.period}</span>

              {/* Puesto, empresa y descripción */}
              <div>
                <h3 className="mb-1 text-[clamp(24px,3vw,44px)] font-medium leading-[1.05] tracking-[-0.04em]">
                  {job.role}
                </h3>
                <span className="text-[15px] text-muted">{job.org}</span>
                <p className="mt-3 max-w-[60ch] text-base leading-[1.55] text-muted">{job.desc}</p>
              </div>

              {/* Etiquetas */}
              <div className="flex max-w-[260px] flex-wrap justify-end gap-1.5 max-md:max-w-none max-md:justify-start">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="whitespace-nowrap rounded-full border border-ink px-3 py-1.5 font-mono text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}