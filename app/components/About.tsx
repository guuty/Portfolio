import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import Statement from "./Statement";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-[clamp(20px,4vw,64px)] py-[clamp(96px,16vh,180px)]"
    >
      <SectionLabel number="01" text="Sobre mí" />
      <h2 id="about-title" className="sr-only">
        Sobre mí
      </h2>

      <Statement text={profile.about.statement} />

      <dl className="mt-24 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8">
        {profile.about.facts.map(([label, value], i) => (
          <Reveal key={label} delay={i * 80} className="fade border-t border-line py-[18px]">
            <dt className="mb-1.5 font-mono text-xs text-muted">{label}</dt>
            <dd className="text-[17px] leading-relaxed">{value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}