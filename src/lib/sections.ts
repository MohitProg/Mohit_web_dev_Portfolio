export interface SectionConfig {
  id:
    | "home"
    | "about"
    | "experience"
    | "skills"
    | "projects"
    | "engineering"
    | "youtube"
    | "writing"
    | "contact";
  index: number;
  code: string;
  label: string;
  path: string;
  theme: "light" | "dark";
  bgClass: string;
  title: string;
  description: string;
}

export const PORTFOLIO_SECTIONS: SectionConfig[] = [
  {
    id: "home",
    index: 0,
    code: "01",
    label: "Home",
    path: "/",
    theme: "light",
    bgClass: "bg-canvas text-ink",
    title: "Mohit Sharma — Full Stack Developer | React.js | Next.js | Node.js",
    description:
      "Portfolio of Mohit Sharma, Full Stack Developer experienced in building SaaS and web applications using React, Next.js, Node.js, PostgreSQL and MongoDB.",
  },
  {
    id: "about",
    index: 1,
    code: "02",
    label: "About",
    path: "/about",
    theme: "light",
    bgClass: "bg-canvas-alt text-ink",
    title: "About — Mohit Sharma",
    description:
      "Self-taught developer from India focused on backend engineering, AI integration, scalable applications, and continuous learning.",
  },
  {
    id: "experience",
    index: 2,
    code: "03",
    label: "Experience",
    path: "/experience",
    theme: "light",
    bgClass: "bg-canvas text-ink",
    title: "Experience — Mohit Sharma",
    description:
      "Full Stack Developer experience building Node.js and Prisma RESTful APIs, optimizing queries, React UIs, and WebSocket + Janus streaming.",
  },
  {
    id: "skills",
    index: 3,
    code: "04",
    label: "Skills",
    path: "/skills",
    theme: "light",
    bgClass: "bg-canvas-alt text-ink",
    title: "Skills — Mohit Sharma",
    description:
      "Interactive technical stack covering frontend, backend, databases, cloud tools, AI integration, WebSockets, and system design fundamentals.",
  },
  {
    id: "projects",
    index: 4,
    code: "05",
    label: "Projects",
    path: "/projects",
    theme: "light",
    bgClass: "bg-canvas text-ink",
    title: "Projects — Mohit Sharma",
    description:
      "Real projects including AI Resume Builder, AI Social Media Application, and Webtech Blog with architecture case studies.",
  },
  {
    id: "engineering",
    index: 5,
    code: "06",
    label: "Engineering",
    path: "/engineering",
    theme: "light",
    bgClass: "bg-canvas-alt text-ink",
    title: "Engineering Architecture — Mohit Sharma",
    description:
      "Interactive architecture diagrams explaining backend API design, WebSockets, Redis & BullMQ, database modeling, Janus video streaming, and auth.",
  },
  {
    id: "youtube",
    index: 6,
    code: "07",
    label: "YouTube",
    path: "/youtube",
    theme: "light",
    bgClass: "bg-canvas-deep text-ink",
    title: "YouTube (Unemployed Mohit) — Mohit Sharma",
    description:
      "Unemployed Mohit YouTube channel hub featuring software development storytelling, project walkthroughs, and learning logs.",
  },
  {
    id: "writing",
    index: 7,
    code: "08",
    label: "Writing",
    path: "/writing",
    theme: "light",
    bgClass: "bg-canvas text-ink",
    title: "Writing & Notes — Mohit Sharma",
    description:
      "Technical notes and engineering posts covering backend architecture, real-time WebSockets, database design, and data structures.",
  },
  {
    id: "contact",
    index: 8,
    code: "09",
    label: "Contact",
    path: "/contact",
    theme: "dark",
    bgClass: "bg-slatepanel text-surface",
    title: "Contact — Mohit Sharma",
    description:
      "Get in touch with Mohit Sharma via email, GitHub, LinkedIn, YouTube, resume download, or direct contact form.",
  },
];

export function getSectionByPath(pathname: string): SectionConfig {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return (
    PORTFOLIO_SECTIONS.find((section) => section.path === normalized) ||
    PORTFOLIO_SECTIONS[0]
  );
}
