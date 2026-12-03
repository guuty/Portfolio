import Reveal from "./Reveal";

// Título grande de sección: cada línea sube desde abajo al entrar en pantalla.
// compact = menos espacio abajo (para secciones que tienen que entrar en una pantalla)
export default function SectionTitle({
  id,
  lines,
  compact = false,
}: {
  id: string;
  lines: string[];
  compact?: boolean;
}) {
  return (
    <Reveal>
      <h2
        id={id}
        className={`${compact ? "mb-[clamp(24px,5vh,48px)]" : "mb-[clamp(40px,8vh,88px)]"} text-[clamp(44px,7.5vw,128px)] font-medium leading-[0.96] tracking-[-0.055em]`}
      >
        {lines.map((line, i) => (
          <span key={line} className="reveal-mask">
            <span style={{ transitionDelay: `${i * 90}ms` }}>{line}</span>
          </span>
        ))}
      </h2>
    </Reveal>
  );
}