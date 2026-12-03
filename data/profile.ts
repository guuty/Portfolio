// data/profile.ts
// Todos los datos del portfolio viven acá.
// Para hacer el portfolio de otra persona, se cambia SOLO este archivo.

// ---------- Tipos: la "forma" de los datos ----------
export type Link = { label: string; value: string; url: string };

export type SkillGroup = { group: string; items: string[] };

export type Experience = {
  period: string;
  role: string;
  org: string;
  desc: string;
  tags: string[];
};

export type Project = {
  title: string;
  desc: string;
  stack: string[];
  image?: string;
  url: string;
};

export type Education = {
  title: string;
  org: string;
  year: string;
  status: "Completado" | "En curso" | "En estudio";
  topics?: string;
};

export type Profile = {
  name: { first: string; last: string; full: string };
  initials: string;
  portrait: { src: string; alt: string };
  about: { statement: string; facts: [label: string, value: string][] };
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  contact: { headline: string; links: Link[] };
};

// ---------- Datos ----------
export const profile: Profile = {
  name: { first: "Gustavo", last: "Ferreyra", full: "Gustavo Leonel Ferreyra" },
  initials: "G.F",

  portrait: {
    src: "/images/gustavo.webp",
    alt: "Retrato en blanco y negro de Gustavo Ferreyra",
  },

  about: {
    statement:
      "Estudiante de ciberseguridad y técnico en programación, con experiencia real en auditorías de seguridad y QA de software. " +
      "Escribo software pensando primero en cómo podría romperse, y protejo sistemas entendiendo cómo están construidos.",
    facts: [
      ["Ubicación", "Argentina"],
      ["Formación", "Técnico en Programación · UTN Avellaneda, 2025"],
      ["Rol actual", "Desarrollo de sistemas complejos de automatización empresarial y auditorías de ciberseguridad"],
      ["Base", "Programación, ciberseguridad, diseño gráfico y soporte técnico de PC"],
      ["Idiomas", "Español nativo · Inglés B1–B2"],
    ],
  },

  skills: [
    { group: "Lenguajes", items: ["Python", "C#", "C++", "SQL", "JavaScript", "TypeScript", "HTML", "CSS"] },
    { group: "Frameworks", items: ["Django", "React", "Next.js", "Tailwind CSS", "Pandas", "NumPy", "Bootstrap"] },
    { group: "Datos", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB Atlas"] },
    { group: "Sistemas", items: ["Linux", "Windows", "PowerShell", "Docker", "Git", "GitHub", "Vercel", "VS Code", "QA testing"] },
    { group: "Diseño", items: ["Photoshop", "Diseño gráfico"] },
    { group: "Defensa", items: ["Auditorías de seguridad", "Análisis de vulnerabilidades", "Gestión de activos y riesgos", "SIEM: Splunk y Chronicle", "Playbooks de respuesta a incidentes"] },
    { group: "Redes", items: ["Modelos TCP/IP y OSI", "Protocolos de red", "Firewalls", "VPN y proxies", "Ataques de red", "Hardening"] },
    { group: "Marcos", items: ["NIST CSF", "NIST RMF", "Tríada CIA", "8 dominios CISSP", "Principios OWASP", "CIS Controls", "MITRE ATT&CK", "ISO 27001"] },
    { group: "IA", items: ["Claude Code" ] },
  ],

  experience: [
    {
      period: "2026 — hoy",
      role: "Cofundador",
      org: "Gara TechArg",
      desc: "Desarrollo de sistemas complejos de automatización empresarial y auditorías de ciberseguridad.",
      tags: ["Automatización", "Auditorías"],
    },
    {
      period: "May — Ago 2026",
      role: "Consultor de ciberseguridad jr",
      org: "PROIOS S.A.",
      desc: "Relevamiento y auditoría de seguridad en entornos corporativos. Identificación de vulnerabilidades, gestión de activos y diseño de infraestructura segura local.",
      tags: ["Auditoría", "Vulnerabilidades", "Riesgos"],
    },
    {
      period: "Mar — Ago 2026",
      role: "QA tester",
      org: "PROIOS S.A.",
      desc: "Pruebas de calidad sobre un sistema de software antes de su puesta en producción, y carga y control de inventarios.",
      tags: ["QA testing", "Inventarios"],
    },
  ],

  projects: [
    {
      title: "Dojo manager",
      desc: "Sistema de alumnos y pagos para un dojo de artes marciales.",
      stack: ["Python", "Django"],
      image: "/images/projects/dojo.svg",
      url: "https://github.com/guuty",
    },
    {
      title: "Zapatería",
      desc: "Sistema de gestión con roles, inventario, ventas y reportes en PDF y Excel.",
      stack: ["Python", "CustomTkinter", "SQLite"],
      image: "/images/projects/zapateria.svg",
      url: "https://github.com/guuty",
    },
    {
      title: "Mostro Mercado",
      desc: "Marketplace online de compra y venta de productos.",
      stack: ["Python"],
      image: "/images/projects/mostro-mercado.svg",
      url: "https://github.com/guuty",
    },
    {
      title: "Capture faces",
      desc: "Detección y captura de rostros con visión por computadora.",
      stack: ["Python"],
      image: "/images/projects/capture-faces.svg",
      url: "https://github.com/guuty",
    },
  ],

  education: [
    { title: "Técnico en Programación", org: "UTN Avellaneda", year: "2025", status: "Completado" },
    {
      title: "Fundamentos de la ciberseguridad",
      org: "Google · ID KOMCDFRN300W",
      year: "2026",
      status: "Completado",
      topics: "Dominios de seguridad CISSP, tipos de ataques, ética profesional y herramientas SIEM",
    },
    {
      title: "Play It Safe: Manage Security Risks",
      org: "Google · ID GPC1K739C58C",
      year: "2026",
      status: "Completado",
      topics: "NIST CSF y RMF, tríada CIA, principios OWASP, auditorías de seguridad y playbooks",
    },
    {
      title: "Connect and Protect: Networks and Network Security",
      org: "Google · ID ZIVZRYYQGPYR",
      year: "2026",
      status: "Completado",
      topics: "Modelos TCP/IP y OSI, firewalls, VPN, ataques de red y hardening",
    },
    { title: "Google Cybersecurity Certificate", org: "Google · programa completo", year: "2026", status: "En curso" },
    { title: "CompTIA Security+", org: "CompTIA", year: "—", status: "En estudio" },
  ],

  contact: {
    headline: "Hablemos.",
    links: [
      { label: "Email", value: "gustavoleonelferreyra@gmail.com", url: "mailto:gustavoleonelferreyra@gmail.com" },
      { label: "LinkedIn", value: "in/gustavo-l-ferreyra", url: "https://www.linkedin.com/in/gustavo-l-ferreyra/" },
      { label: "GitHub", value: "github.com/guuty", url: "https://github.com/guuty" },
    ],
  },
};