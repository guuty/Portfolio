import { profile, type Education as EducationItem } from "@/data/profile";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SectionTitle from "./SectionTitle";

// Estilo de la etiqueta según el estado.
// Si agregás un estado nuevo en profile.ts, TypeScript te obliga a darle estilo acá.
const statusStyles: Record<EducationItem["status"], string> = {
  Completado: "border-ink bg-ink text-ivory",
  "En curso": "border-ink",
  "En estudio": "border-dashed border-ink text-muted",
};

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="px-[clamp(20px,4vw,64px)] py-[clamp(96px,16vh,180px)]"
    >
      <SectionLabel number="05" text="Formación y certificaciones" />
      <SectionTitle id="education-title" lines={["Siempre", "aprendiendo."]} />

      <ul>
        {profile.education.map((item) => (
          <li key={item.title}>
            <Reveal className="reveal-line grid grid-cols-[80px_minmax(0,1fr)_auto] items-baseline gap-6 py-7 max-md:grid-cols-[minmax(0,1fr)_auto]">
              {/* Año (en celular ocupa toda la fila) */}
              <span className="font-mono text-[13px] text-muted max-md:col-span-full">{item.year}</span>

              {/* Título, institución y temas */}
              <div>
                <h3 className="mb-1 text-[clamp(24px,3vw,44px)] font-medium leading-[1.05] tracking-[-0.04em]">
                  {item.title}
                </h3>
                <span className="text-[15px] text-muted">{item.org}</span>
                {item.topics && (
                  <p className="mt-2.5 max-w-[70ch] font-mono text-[13px] leading-relaxed">{item.topics}</p>
                )}
              </div>

              {/* Estado */}
              <span
                className={`whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-xs ${statusStyles[item.status]}`}
              >
                {item.status}
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}