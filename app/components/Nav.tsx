import { profile } from "@/data/profile";

// Secciones del menú: el id tiene que coincidir con el id de cada <section>
const sections = [
  { id: "about", label: "Sobre mí" },
  { id: "experience", label: "Experiencia" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Proyectos" },
  { id: "education", label: "Formación" },
  { id: "contact", label: "Contacto" },
];

// Subrayado que aparece desde la izquierda al pasar el mouse
const linkClass =
  "relative after:absolute after:inset-x-0 after:-bottom-[3px] after:h-px after:bg-current " +
  "after:origin-right after:scale-x-0 after:transition-transform after:duration-500 " +
  "after:ease-[cubic-bezier(.22,1,.36,1)] hover:after:origin-left hover:after:scale-x-100";

export default function Nav() {
  return (
    <>
      {/* Invisible hasta que se navega con Tab */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-ink focus:px-3 focus:py-2 focus:text-ivory"
      >
        Saltar al contenido
      </a>

      <nav
        aria-label="Principal"
        className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-[clamp(20px,4vw,64px)] py-[18px] font-mono text-[13px] text-white mix-blend-difference"
      >
        <a href="#top">{profile.initials}</a>

        <ul className="flex gap-6 max-md:hidden">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={linkClass}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}