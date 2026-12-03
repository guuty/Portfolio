import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="px-[clamp(20px,4vw,64px)] py-[clamp(96px,16vh,180px)]"
    >
      <SectionLabel number="03" text="Skills" />
      <SectionTitle id="skills-title" lines={["Lo que uso", "todos los días."]} />

      <div>
        {profile.skills.map((group) => (
          <Reveal
            key={group.group}
            className="reveal-line grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-baseline gap-6 py-7 max-md:grid-cols-1 max-md:gap-4"
          >
            {/* Nombre del grupo, sale de la ranura */}
            <h3 className="text-[clamp(32px,4.6vw,76px)] font-medium leading-[0.96] tracking-[-0.05em]">
              <span className="reveal-mask">
                <span>{group.group}</span>
              </span>
            </h3>

            {/* Chips: aparecen en cascada */}
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item, i) => (
                <li
                  key={item}
                  className="chip cursor-default rounded-full border border-line px-3.5 py-[7px] font-mono text-[13px]"
                  style={{ "--i": i } as CSSProperties}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
