import Reveal from "./Reveal";

// Etiqueta chica de cada sección: "01 — Sobre mí"
export default function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <Reveal className="fade">
      <p className="mb-[clamp(32px,6vh,64px)] flex items-center gap-3 font-mono text-[13px] text-muted before:h-px before:w-7 before:bg-current">
        {number} — {text}
      </p>
    </Reveal>
  );
}