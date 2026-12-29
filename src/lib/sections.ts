export interface SectionConfig {
  id:
    | "home"
    | "about"
    | "experience"
    | "skills"
    | "projects"
    | "engineering"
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
      "Full Stack Developer from Delhi, India focused on backend engineering, AI integration, scalable applications, and continuous learning.",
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
      "Technical stack covering frontend, backend, databases, cloud tools, AI integration, WebSockets, and system design fundamentals.",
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
      "Full-stack projects including AI Resume Builder, AI Social Media Application, and Webtech Blog with architecture case studies.",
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
      "Interactive architecture diagrams covering backend API design, WebSockets, Redis & BullMQ, database modeling, Janus video streaming, and authentication.",
  },
  {
    id: "contact",
    index: 6,
    code: "07",
    label: "Contact",
    path: "/contact",
    theme: "dark",
    bgClass: "bg-slatepanel text-surface",
    title: "Contact — Mohit Sharma",
    description:
      "Get in touch with Mohit Sharma via email, GitHub, LinkedIn, or the direct contact form.",
  },
];

export const PORTFOLIO_SECTION_COUNT = PORTFOLIO_SECTIONS.length;

export function getSectionByPath(pathname: string): SectionConfig {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return (
    PORTFOLIO_SECTIONS.find((section) => section.path === normalized) ||
    PORTFOLIO_SECTIONS[0]
  );
}
