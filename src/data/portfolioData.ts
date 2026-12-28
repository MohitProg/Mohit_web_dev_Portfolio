export interface ProjectCaseFile {
  id: string;
  projectNumber: string;
  title: string;
  tagline: string;
  category: string;
  filterCategory: "all" | "ai-mern" | "realtime-systems" | "web-platform";
  status: string;
  accentColor: "blue" | "violet" | "cyan";
  description: string;
  problem: string;
  solution?: string;
  architectureSummary: string;
  architecturePoints: string[];
  architectureHighlights?: string[];
  features: string[];
  engineeringDecisions: string[];
  technicalChallenges: string[];
  implementationDetails: string[];
  lessonsLearned: string[];
  techStack: string[];
  githubUrl: string;
  githubRepoPlaceholder?: string;
  liveUrl?: string;
  mockupType: "resume" | "social" | "blog";
  imagePath?: string;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  durationNote: string;
  type: string;
  current: boolean;
  summary: string;
  highlights: string[];
  responsibilities: string[];
  techUsed: string[];
}

export interface AboutMilestone {
  id: string;
  phase: string;
  label: string;
  title: string;
  summary: string;
  focusTags: string[];
}

export interface SkillNode {
  name: string;
  context: string;
  usedIn: string[];
}

export interface SkillDomain {
  id: string;
  title: string;
  code: string;
  accent: "blue" | "violet" | "cyan";
  summary: string;
  skills: SkillNode[];
}

export interface EngineeringNode {
  id: string;
  label: string;
  layer: "Client" | "Gateway" | "Service" | "Queue / Cache" | "Data / Media";
  protocol: string;
  summary: string;
  decisions: string[];
}

export interface EngineeringDiagram {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  contextTag: string;
  description: string;
  flowSteps: string[];
  nodes: EngineeringNode[];
  tradeoffs: string[];
}

export interface NoteArticle {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  description: string;
  category: string;
  externalUrl?: string;
  summaryPoints: string[];
  sections: {
    heading: string;
    content: string;
    codeSnippet?: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Mohit Sharma",
  monogram: "MS",
  role: "Full Stack Developer | React.js | Next.js | Node.js",
  title: "Full Stack Developer | React.js | Next.js | Node.js",
  bioHeadline: "Full Stack Developer | React.js | Next.js | Node.js",
  tagline:
    "Building meaningful digital experiences through code, creativity, and continuous learning.",
  introSummary:
    "Full Stack Developer experienced in building SaaS and web applications using React, Next.js, Node.js, PostgreSQL and MongoDB. Skilled in developing REST APIs, real-time features, and responsive UIs.",
  professionalSummary:
    "Full Stack Developer experienced in building SaaS and web applications using React, Next.js, Node.js, PostgreSQL and MongoDB. Skilled in developing REST APIs, real-time features, responsive UIs. Focused on delivering scalable solutions and optimizing application performance.",
  liveSiteUrl: "https://mohitportversion2.netlify.app/",
  sourceRepoPlaceholder: "[ADD_PORTFOLIO_SOURCE_REPO_URL]",
  portraitImage: "/images/mohit_portrait.jpeg",
  blogUrl: "https://webtechversion2.web.app/",
  email: "mohit.sharma327043@gmail.com",
  phone: "+91 96251 84227",
  location: "Delhi, India",
  githubUrl: "https://github.com/MohitProg",
  linkedinUrl: "https://www.linkedin.com/in/mohit-sharma-3251722a9/",
  youtubeUrl: "[ADD_YOUTUBE_CHANNEL_URL]",
  youtubeChannelName: "Unemployed Mohit",
  resumePageRoute: "/resume",
  resumePdfPlaceholder: "[ADD_STATIC_RESUME_PDF_PATH_OR_KEEP_/resume]",
  availabilityBadge: "Open to Software Developer & Full Stack roles",
  certification: {
    title: "Web Development Certification",
    issuer: "Global Institute of Cyber Security and Ethical Hacking",
    year: "6-month program",
    status: "Completed",
  },
  dsaCoursework: {
    title: "Data Structures & Algorithms",
    issuer: "Apna College",
    year: "In Progress",
    status: "Coursework (in progress)",
  },
  education: Object.assign(
    [
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Amity University, Delhi",
        year: "2026",
        period: "2026",
        status: "Amity University, Delhi",
        location: "Delhi, India",
        details:
          "Undergraduate computer applications degree alongside self-taught full-stack engineering.",
      },
      {
        degree: "Web Development Certification",
        institution: "Global Institute of Cyber Security and Ethical Hacking",
        year: "6-month program",
        period: "6-month program",
        status: "Completed",
        location: "Delhi, India",
        details:
          "6-month practical program covering frontend interfaces, backend APIs, and database-driven web development.",
      },
      {
        degree: "Data Structures & Algorithms",
        institution: "Apna College",
        year: "In Progress",
        period: "Coursework (In Progress)",
        status: "In Progress",
        location: "Online",
        details:
          "Ongoing coursework focused on core data structures, algorithmic thinking, and problem solving.",
      },
    ],
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Amity University, Delhi",
      year: "2026",
      period: "2026",
      status: "2026",
      location: "Delhi, India",
    }
  ),
};

export const ABOUT_TIMELINE: AboutMilestone[] = [
  {
    id: "self-taught-roots",
    phase: "01 · Foundations",
    label: "Self-Taught Journey · India",
    title: "Learning by Building from First Principles",
    summary:
      "Started as a self-taught developer in India driven by curiosity about how websites work end-to-end—moving from HTML/CSS and JavaScript fundamentals into component architecture, APIs, and databases.",
    focusTags: ["HTML & CSS", "JavaScript", "Self-Directed Learning"],
  },
  {
    id: "fullstack-projects",
    phase: "02 · Shipping Products",
    label: "Personal Projects & Practice",
    title: "Turning Ideas into Working Web Applications",
    summary:
      "Built practical personal projects including an AI Resume Builder, a Real-Time AI Social Media Application, and the Webtech Blog to learn authentication, CRUD workflows, PDF generation, file storage, and asynchronous queues.",
    focusTags: ["MERN Stack", "TypeScript", "PostgreSQL", "Prisma"],
  },
  {
    id: "industry-experience",
    phase: "03 · Production Experience",
    label: "Optimize Innovation · Industry Experience",
    title: "RESTful APIs, Query Optimization & Real-Time Streaming",
    summary:
      "Designed and developed Node.js and Prisma RESTful APIs for relational databases, optimized queries and custom filtering in a high-traffic operational insights platform, maintained clean code quality with ESLint and peer reviews, and maintained WebSocket + Janus streaming connections.",
    focusTags: ["Node.js & Prisma", "Query Optimization", "ESLint", "WebSockets & Janus"],
  },
  {
    id: "ai-backend-scale",
    phase: "04 · Current Direction",
    label: "AI, Backend Engineering & Scalability",
    title: "Scalable Backends, Queues & Applied AI",
    summary:
      "Focused on deepening backend engineering, Redis caching, BullMQ background processing, Gemini API integrations, and system design fundamentals while sharing build stories on YouTube (Unemployed Mohit).",
    focusTags: ["Backend Engineering", "Redis & BullMQ", "Gemini API", "System Design"],
  },
];

export const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  {
    id: "optimize-innovation-dev",
    role: "Assistant Software Developer",
    company: "Optimize Innovation",
    location: "Delhi, India",
    period: "September 2025 — Present",
    durationNote: "Full-Time",
    type: "Full-Time",
    current: true,
    summary:
      "Designing and developing Node.js and Prisma RESTful APIs, optimizing search and data retrieval performance in a high-traffic operational insights platform, enforcing clean code quality with ESLint, and maintaining WebSocket and Janus peer-to-peer streaming connections.",
    highlights: [
      "Node.js & Prisma RESTful APIs",
      "Query Optimization & Custom Filtering",
      "Peer Code Reviews & ESLint",
      "WebSocket & Janus P2P Streaming",
    ],
    responsibilities: [
      "Designed and developed RESTful APIs using Node.js and ORM tools (Prisma) to enable efficient data access and perform robust CRUD operations across relational databases.",
      "Enhanced search and data retrieval performance by optimizing queries and integrating custom filtering mechanisms within a high-traffic operational insights platform.",
      "Maintain high code quality through peer code reviews and adherence to clean code principles using ESLint.",
      "Maintain peer-to-peer connections between users for streaming using WebSocket and Janus.",
    ],
    techUsed: [
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "React.js",
      "Next.js",
      "ESLint",
      "WebSockets",
      "Janus",
      "REST APIs",
    ],
  },
  {
    id: "optimize-innovation-intern",
    role: "Assistant Software Developer Intern",
    company: "Optimize Innovation",
    location: "Delhi, India",
    period: "April 2025 — September 2025",
    durationNote: "6 months · Internship",
    type: "Internship",
    current: false,
    summary:
      "Built and refined reusable UI components, implemented responsive layouts across frontend screens, and validated API responses and form validation behavior.",
    highlights: [
      "Reusable UI Components",
      "Responsive Frontend Layouts",
      "Form & API Validation",
    ],
    responsibilities: [
      "Built and refined reusable website UI components and implemented responsive layouts across frontend screens.",
      "Developed new frontend functionality, fixed UI-level bugs and validated API responses and form/API validation behaviour.",
    ],
    techUsed: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "idesign-market-intern",
    role: "Frontend Developer Intern",
    company: "iDESIGN.market",
    location: "Gurugram, India",
    period: "April 2024 — July 2024",
    durationNote: "4 months · Internship",
    type: "Internship",
    current: false,
    summary:
      "Developed responsive React.js user interfaces, integrated frontend screens with REST APIs, and worked on authentication flows and UI bug fixes.",
    highlights: [
      "Responsive React.js UI",
      "REST API Integration",
      "Auth UI Flows",
    ],
    responsibilities: [
      "Developed responsive React.js interfaces and integrated frontend screens with REST APIs.",
      "Worked on UI improvements, frontend bug fixes and secure authentication-related interface flows.",
    ],
    techUsed: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "frontend",
    title: "Frontend",
    code: "DOMAIN_01",
    accent: "blue",
    summary:
      "Component architecture, typed React interfaces, App Router layouts, and accessible responsive styling.",
    skills: [
      { name: "HTML", context: "Semantic structure and accessible document hierarchy", usedIn: ["All Projects"] },
      { name: "CSS", context: "Responsive layouts, custom properties, and layout precision", usedIn: ["All Projects"] },
      { name: "JavaScript", context: "ES6+ async patterns, DOM events, and state logic", usedIn: ["Webtech Blog", "Optimize Innovation"] },
      { name: "TypeScript", context: "End-to-end typed interfaces, API payloads, and schemas", usedIn: ["AI Resume Builder", "AI Social Media Application"] },
      { name: "React", context: "Reusable components, custom hooks, and interactive UIs", usedIn: ["AI Resume Builder", "AI Social Media Application", "Webtech Blog"] },
      { name: "Next.js", context: "App Router, multi-route architecture, and SEO metadata", usedIn: ["Portfolio", "SaaS Applications"] },
      { name: "Tailwind CSS", context: "Design tokens, responsive grids, and editorial styling", usedIn: ["AI Resume Builder", "Portfolio", "Social Media App"] },
      { name: "shadcn/ui", context: "Accessible UI component library integration", usedIn: ["Social Media App"] },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    code: "DOMAIN_02",
    accent: "violet",
    summary:
      "RESTful services, request validation, authentication flows, SMTP workflows, and Python/FastAPI integration.",
    skills: [
      { name: "Node.js", context: "Async runtime for RESTful APIs, Prisma ORM workflows, and socket servers", usedIn: ["Optimize Innovation", "AI Resume Builder", "Webtech Blog"] },
      { name: "Express.js", context: "Modular routing, middleware pipelines, and error handling", usedIn: ["AI Resume Builder", "Webtech Blog"] },
      { name: "Python", context: "Backend scripting and face-verification functionality", usedIn: ["Optimize Innovation"] },
      { name: "FastAPI", context: "Typed Python REST endpoints and service prototyping", usedIn: ["Backend Services", "AI / Verification APIs"] },
      { name: "SMTP", context: "Transactional email and verification delivery workflows", usedIn: ["Backend Workflows", "OTP Verification"] },
    ],
  },
  {
    id: "data",
    title: "Data",
    code: "DOMAIN_03",
    accent: "cyan",
    summary:
      "Relational modeling, document schemas, query optimization, ORM queries, and caching.",
    skills: [
      { name: "MongoDB", context: "Document storage for resumes, posts, and user blogs", usedIn: ["AI Resume Builder", "Webtech Blog"] },
      { name: "PostgreSQL", context: "Relational schemas for social interactions and high-traffic insights platforms", usedIn: ["AI Social Media Application", "Optimize Innovation"] },
      { name: "MySQL", context: "Relational database querying and structured data schemas", usedIn: ["Backend Services"] },
      { name: "Prisma", context: "Type-safe ORM queries, custom filtering, and relational CRUD operations", usedIn: ["Optimize Innovation", "AI Resume Builder", "AI Social Media Application"] },
      { name: "Redis", context: "In-memory caching, pub/sub events, and BullMQ backing store", usedIn: ["AI Social Media Application", "Engineering Architecture"] },
    ],
  },
  {
    id: "tools-infra",
    title: "Tools & Infrastructure",
    code: "DOMAIN_04",
    accent: "blue",
    summary:
      "Version control, code quality with ESLint, cloud storage, deployment, and stateless API authentication.",
    skills: [
      { name: "Git", context: "Branching, clean commit history, and collaborative debugging", usedIn: ["All Projects"] },
      { name: "GitHub", context: "Repositories, peer code reviews, and source management", usedIn: ["All Projects"] },
      { name: "ESLint", context: "Enforcing clean code principles and consistent peer-reviewed quality", usedIn: ["Optimize Innovation", "Next.js Apps"] },
      { name: "Docker", context: "Containerizing services and reproducible local databases", usedIn: ["Backend Environments"] },
      { name: "Firebase", context: "Static hosting and web deployment workflows", usedIn: ["Webtech Blog"] },
      { name: "AWS S3", context: "Cloud object storage for profile photos and media uploads", usedIn: ["AI Social Media Application", "SaaS Workflows"] },
      { name: "REST APIs", context: "Resource endpoints, status codes, and form/API validation", usedIn: ["All Projects", "Optimize Innovation"] },
      { name: "JWT", context: "Stateless session tokens and protected route verification", usedIn: ["AI Social Media Application", "Webtech Blog"] },
    ],
  },
  {
    id: "also",
    title: "Also & Systems",
    code: "DOMAIN_05",
    accent: "violet",
    summary:
      "Cross-cutting engineering work spanning AI models, WebSockets/Janus streaming, background queues, and architecture.",
    skills: [
      { name: "AI Integration", context: "Prompt design, structured JSON output, and fallback handling", usedIn: ["AI Resume Builder"] },
      { name: "Gemini / Claude / ChatGPT", context: "Gemini API product integration and AI-assisted development workflows", usedIn: ["AI Resume Builder", "Daily Workflows"] },
      { name: "WebSockets & Socket.IO", context: "Bi-directional channels for live notifications, presence, and P2P connections", usedIn: ["Optimize Innovation", "AI Social Media Application"] },
      { name: "Janus", context: "Peer-to-peer WebRTC media connections for live streaming", usedIn: ["Optimize Innovation"] },
      { name: "Background Processing", context: "Asynchronous job queues with BullMQ and Redis", usedIn: ["AI Social Media Application"] },
      { name: "System Design Fundamentals", context: "Service separation, query optimization, and queue decoupling", usedIn: ["Engineering Architecture"] },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectCaseFile[] = [
  {
    id: "ai-resume-builder",
    projectNumber: "01",
    title: "AI Resume Builder",
    tagline:
      "MERN + TypeScript application with Gemini API resume generation, ATS scoring, templates, PDF generation, and Cloudinary media handling",
    category: "MERN · TypeScript · Gemini AI",
    filterCategory: "ai-mern",
    status: "Live Deployment",
    accentColor: "blue",
    description:
      "A full-stack MERN and TypeScript web application where users build structured resumes across multiple templates, generate tailored content and ATS scores via the Gemini API, upload assets through Cloudinary, and export print-ready PDFs.",
    problem:
      "Job seekers struggle to turn raw experience into clear, ATS-friendly resume bullets while keeping formatting intact across different layout templates and downloadable PDFs.",
    solution:
      "Built a typed MERN application integrating the Gemini API for guided resume generation and ATS scoring, template switching, Cloudinary asset storage, and clean PDF generation.",
    architectureSummary:
      "Typed React frontend communicating with a Node.js and Express REST API backed by MongoDB, integrating the Gemini API for AI generation/scoring and Cloudinary for profile/media uploads.",
    architecturePoints: [
      "MERN stack with TypeScript contracts shared across resume sections",
      "Gemini API integration for AI-assisted resume writing and ATS scoring",
      "Multiple switchable resume templates with live preview",
      "PDF generation and download pipeline preserving print pagination",
      "Cloudinary integration for handling uploaded profile/document assets",
    ],
    architectureHighlights: [
      "Gemini API resume generation & ATS scoring workflow",
      "Multi-template preview + PDF generation + Cloudinary uploads",
    ],
    features: [
      "AI-assisted resume generation with Gemini API",
      "ATS scoring feedback against structured resume sections",
      "Multiple customizable templates",
      "One-click PDF generation and download",
      "Cloudinary asset storage & resume CRUD management",
    ],
    engineeringDecisions: [
      "Used strict TypeScript interfaces for resume sections so template switches and PDF renders never break on missing optional fields.",
      "Separated Gemini API prompt orchestration onto the Node.js backend to keep API keys secure and validate responses before saving to MongoDB.",
      "Offloaded user image assets to Cloudinary rather than storing binary payloads directly in MongoDB.",
    ],
    technicalChallenges: [
      "Keeping PDF pagination predictable across varying bullet lengths without splitting section headings across pages.",
      "Handling variable AI output structures cleanly so Gemini responses map reliably into editable form fields and ATS score feedback.",
    ],
    implementationDetails: [
      "Express.js controllers coordinating MongoDB CRUD operations, Gemini API calls, and Cloudinary upload signatures",
      "Modular React template components consuming normalized TypeScript resume state",
      "Print-calibrated CSS layout rules for crisp PDF generation",
    ],
    lessonsLearned: [
      "Validating AI responses with strict TypeScript shapes makes AI features far more dependable in interactive forms.",
      "Treating AI as an editable assistant (rather than a locked black box) produces much better user workflows.",
    ],
    techStack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "TypeScript",
      "Gemini API",
      "PDF Generation",
      "Cloudinary",
    ],
    githubUrl: "https://github.com/MohitProg",
    githubRepoPlaceholder: "[ADD_AI_RESUME_BUILDER_REPO_URL]",
    liveUrl: "https://ai-resume-builder-omega-ochre.vercel.app/",
    imagePath: "/images/project_resume_builder.jpg",
    mockupType: "resume",
  },
  {
    id: "ai-social-media-app",
    projectNumber: "02",
    title: "AI Social Media Application",
    tagline:
      "React, TypeScript, Node.js, PostgreSQL, Prisma, Redis, and BullMQ platform with authentication and background processing",
    category: "Full-Stack · Queues & Real-Time",
    filterCategory: "realtime-systems",
    status: "Live Preview",
    accentColor: "violet",
    description:
      "A full-stack social application built with React, TypeScript, and Node.js using PostgreSQL and Prisma for relational social graphs, paired with Redis caching, BullMQ background job processing, and secure authentication.",
    problem:
      "Interactive social platforms must serve relational feeds and authentication quickly without blocking user requests on heavy notifications, feed fan-outs, or background tasks.",
    solution:
      "Structured a Node.js backend around PostgreSQL + Prisma for transactional social state, Redis for fast caching and state lookup, and BullMQ worker queues for non-blocking background processing.",
    architectureSummary:
      "Typed React client connected to a Node.js REST & real-time API; PostgreSQL accessed via Prisma ORM; Redis caching layer and BullMQ background job queues.",
    architecturePoints: [
      "Relational social data modeling (users, posts, follows, likes, comments) in PostgreSQL with Prisma",
      "Stateless & token-based authentication protecting user actions and sessions",
      "Redis in-memory layer accelerating frequent reads and backing job queues",
      "BullMQ background processing workers decoupling async tasks from HTTP request latency",
      "TypeScript type safety across frontend components and backend API handlers",
    ],
    architectureHighlights: [
      "PostgreSQL + Prisma relational modeling with Redis caching",
      "BullMQ asynchronous background processing & auth flows",
    ],
    features: [
      "User authentication and protected social actions",
      "Posts, comments, likes, saved posts, and follow/unfollow relationships",
      "Redis caching for responsive feed queries",
      "BullMQ background job processing for async workflows",
      "Real-time updates and responsive UI",
    ],
    engineeringDecisions: [
      "Chose PostgreSQL with Prisma ORM so many-to-many relations (followers, likes, saved posts) remain consistent and easy to query.",
      "Introduced BullMQ backed by Redis to move slower tasks (notifications, async processing) off the main HTTP request thread.",
      "Enforced TypeScript interfaces across API request/response layers to catch contract mismatches early.",
    ],
    technicalChallenges: [
      "Preventing stale cached feed state in Redis after concurrent post creations, likes, or unfollow actions.",
      "Designing idempotent BullMQ job handlers and retry behavior so transient failures do not duplicate notifications.",
    ],
    implementationDetails: [
      "Prisma schema with indexed foreign keys on userId and postId for fast feed joins",
      "Redis cache key strategy with targeted invalidation on mutation endpoints",
      "BullMQ producer/worker separation inside the Node.js service layer",
    ],
    lessonsLearned: [
      "Separating synchronous API responses from BullMQ background workers makes perceived app latency consistently fast.",
      "Relational databases paired with Redis solve both integrity and speed when clear cache invalidation boundaries are defined.",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Authentication",
    ],
    githubUrl: "https://github.com/MohitProg",
    githubRepoPlaceholder: "[ADD_SOCIAL_MEDIA_REPO_URL]",
    liveUrl: "https://ai-social-media-web-app.vercel.app/",
    imagePath: "/images/project_social_media.jpg",
    mockupType: "social",
  },
  {
    id: "webtech-blog-webapp",
    projectNumber: "03",
    title: "Webtech Blog",
    tagline:
      "MERN-based blogging application with full post CRUD, likes, comments, saved blogs, and OTP-verified authentication",
    category: "MERN · Full-Stack Web App",
    filterCategory: "web-platform",
    status: "Live on Firebase",
    accentColor: "cyan",
    description:
      "A MERN stack blogging platform built with MongoDB, Express.js, React.js, and Node.js supporting post creation, editing, deletion, likes, comments, saved blogs, category browsing, and OTP-verified login and registration.",
    problem:
      "Technical blogging apps need frictionless writing and reading workflows while protecting registration and login flows against unverified or automated signups.",
    solution:
      "Built a full-stack MERN application featuring clean CRUD authoring, reader engagement (likes, comments, saved blogs), responsive UI, and email OTP-verified login and registration.",
    architectureSummary:
      "React.js responsive client hosted on Firebase communicating with an Express.js/Node.js REST API, MongoDB document storage, and OTP authentication flows.",
    architecturePoints: [
      "Complete post creation, editing, and deletion (CRUD) workflows",
      "OTP-verified login and registration flows using email verification",
      "Interactive reader engagement: likes, comments, and saved blogs",
      "MongoDB collections modeled for users, posts, comments, and saved references",
      "Responsive interface built for desktop and mobile reading",
    ],
    architectureHighlights: [
      "MERN CRUD publishing with likes, comments, and saved blogs",
      "OTP-verified login & registration flows",
    ],
    features: [
      "Create, edit, publish, and delete blog posts",
      "OTP-verified user registration and login",
      "Post likes, reader comments, and saved blogs list",
      "Category tags and search filtering",
      "Responsive reading layout",
    ],
    engineeringDecisions: [
      "Modeled blog posts, comments, and saved posts cleanly in MongoDB to support flexible article bodies and quick category filtering.",
      "Added an OTP verification step during signup and login so accounts require verified email ownership.",
      "Structured Express REST endpoints with explicit authorization checks before editing or deleting posts.",
    ],
    technicalChallenges: [
      "Managing OTP expiration windows and preventing repeated verification requests cleanly.",
      "Keeping post like counts and user saved-blog lists consistent when users toggle actions quickly.",
    ],
    implementationDetails: [
      "Express.js & Node.js REST routes backed by MongoDB models",
      "React.js state synchronization for likes, comments, and saved bookmarks",
      "Responsive styling across article cards, search bar, and navigation",
    ],
    lessonsLearned: [
      "Designing authentication state and authorization middleware early prevents edge cases across CRUD endpoints.",
      "Clear content hierarchy and fast search make technical blogs genuinely pleasant to read.",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "OTP Auth", "REST APIs"],
    githubUrl: "https://github.com/MohitProg",
    githubRepoPlaceholder: "[ADD_WEBTECH_BLOG_REPO_URL]",
    liveUrl: "https://webtechversion2.web.app/",
    imagePath: "/images/project_blog_otp.jpg",
    mockupType: "blog",
  },
];

export const ENGINEERING_DIAGRAMS: EngineeringDiagram[] = [
  {
    id: "backend-api-architecture",
    code: "ARCH_01",
    title: "Backend Architecture & API Design",
    subtitle: "Layered Request Lifecycle in Node.js, Express & FastAPI",
    category: "Backend Engineering",
    contextTag: "Applied in: All Full-Stack Projects & Past SaaS Work",
    description:
      "How incoming HTTP requests move through validation, authentication, controller-service separation, and persistence without mixing business workflows into route files.",
    flowSteps: [
      "Client Request (HTTPS / JSON)",
      "Auth & Payload Validation Middleware",
      "Controller -> Service Workflow Layer",
      "ORM / ODM Query (Prisma / MongoDB)",
    ],
    nodes: [
      {
        id: "client",
        label: "React / Next.js Client",
        layer: "Client",
        protocol: "HTTPS · REST JSON",
        summary: "Sends typed payloads with Authorization headers or cookies and handles loading/error states.",
        decisions: [
          "Validate user forms before dispatch to avoid unnecessary round-trips.",
          "Normalize error responses so UI screens show clear field-level feedback.",
        ],
      },
      {
        id: "gateway",
        label: "Middleware & Auth Guard",
        layer: "Gateway",
        protocol: "JWT / Schema Validation",
        summary: "Verifies JWT tokens or session cookies, enforces route permissions, and validates incoming JSON shapes.",
        decisions: [
          "Reject malformed payloads before touching business services.",
          "Attach authenticated user context cleanly for downstream handlers.",
        ],
      },
      {
        id: "service",
        label: "Controller & Service Layer",
        layer: "Service",
        protocol: "Node.js / Express / FastAPI",
        summary: "Controllers parse HTTP params and delegate core domain rules to independent service functions.",
        decisions: [
          "Keep domain logic decoupled from Express req/res objects so workflows stay testable.",
          "Forward unexpected errors to a centralized error handler.",
        ],
      },
      {
        id: "db",
        label: "Database Access Layer",
        layer: "Data / Media",
        protocol: "Prisma (PostgreSQL) / MongoDB",
        summary: "Executes indexed reads and transactional writes with explicit field projections.",
        decisions: [
          "Select only needed columns/fields to keep API payloads lightweight.",
        ],
      },
    ],
    tradeoffs: [
      "Separating controllers from services adds a small amount of boilerplate upfront, but keeps large SaaS workflows (leave, attendance, posts) maintainable.",
      "Centralized error middleware guarantees consistent JSON responses instead of scattered try/catch formats.",
    ],
  },
  {
    id: "websockets-realtime",
    code: "ARCH_02",
    title: "WebSockets & Real-Time Communication",
    subtitle: "Bi-Directional Presence, Live Notifications & Monitoring",
    category: "Real-Time Systems",
    contextTag: "Applied in: Social Media App & Past Monitoring Systems",
    description:
      "Pairing stateless REST APIs for initial loads and mutations with persistent Socket.IO / WebSocket rooms for instant state propagation.",
    flowSteps: [
      "HTTP Handshake -> WS Upgrade",
      "Room / User Channel Registration",
      "Targeted Event Broadcast",
      "Disconnect / Reconnect Sync",
    ],
    nodes: [
      {
        id: "ws-client",
        label: "Browser Socket Client",
        layer: "Client",
        protocol: "WSS · Socket.IO",
        summary: "Maintains one persistent socket connection and subscribes to user-specific notification rooms.",
        decisions: [
          "Fetch initial feed/state via REST, then apply real-time deltas over WebSockets.",
        ],
      },
      {
        id: "ws-server",
        label: "Socket Gateway & Rooms",
        layer: "Gateway",
        protocol: "Event Routing · Heartbeat",
        summary: "Authenticates socket connections, tracks active/inactive presence, and emits events only to relevant rooms.",
        decisions: [
          "Partition broadcasts into room IDs instead of global broadcasts to prevent noise and wasted bandwidth.",
        ],
      },
      {
        id: "ws-presence",
        label: "Presence & Event State",
        layer: "Queue / Cache",
        protocol: "Redis / In-Memory State",
        summary: "Tracks active socket sessions and broadcasts online/offline changes cleanly on connect and disconnect.",
        decisions: [
          "Handle multi-tab sessions gracefully before marking a user inactive.",
        ],
      },
      {
        id: "ws-persist",
        label: "Notification Persistence",
        layer: "Data / Media",
        protocol: "PostgreSQL / Prisma",
        summary: "Stores durable notification records so offline users still see missed updates on next login.",
        decisions: [
          "Never treat an ephemeral WebSocket emit as the sole source of truth.",
        ],
      },
    ],
    tradeoffs: [
      "WebSockets avoid repeated HTTP polling overhead, though they require explicit reconnect and presence cleanup handling.",
    ],
  },
  {
    id: "redis-bullmq",
    code: "ARCH_03",
    title: "Redis Caching & BullMQ Processing",
    subtitle: "Non-Blocking Background Jobs & Fast Read Paths",
    category: "Scalability & Queues",
    contextTag: "Applied in: AI Social Media Application",
    description:
      "Using Redis as an in-memory read cache alongside BullMQ worker queues so slow side effects never block HTTP responses.",
    flowSteps: [
      "Mutation API Returns Fast",
      "Enqueue Job in BullMQ",
      "Redis Stores Queue & Cache Keys",
      "Worker Processes Async Task",
    ],
    nodes: [
      {
        id: "api-producer",
        label: "Node.js API Producer",
        layer: "Service",
        protocol: "HTTP 201 / 202 + Queue Push",
        summary: "Commits primary database state, invalidates stale cache keys, and enqueues follow-up tasks in BullMQ.",
        decisions: [
          "Keep user-facing endpoints fast by deferring secondary tasks (notifications, emails, processing).",
        ],
      },
      {
        id: "redis-core",
        label: "Redis Store",
        layer: "Queue / Cache",
        protocol: "In-Memory Key/Value + Lists",
        summary: "Serves hot read data with TTLs and acts as the persistent message broker backing BullMQ.",
        decisions: [
          "Always pair Redis caches with explicit TTLs and mutation-triggered invalidation.",
        ],
      },
      {
        id: "bullmq-worker",
        label: "BullMQ Worker Process",
        layer: "Service",
        protocol: "Async Job Consumer + Retries",
        summary: "Pulls jobs asynchronously with configurable concurrency, backoff retries, and failure logging.",
        decisions: [
          "Design worker tasks to be idempotent so retries on transient errors stay safe.",
        ],
      },
      {
        id: "side-effects",
        label: "DB / Email / Notifications",
        layer: "Data / Media",
        protocol: "SMTP / Sockets / Storage",
        summary: "Completes downstream delivery outside the client HTTP latency budget.",
        decisions: [
          "Log failed jobs cleanly for inspection rather than silently dropping errors.",
        ],
      },
    ],
    tradeoffs: [
      "Eventual consistency in background queues requires UI optimistic updates or socket notifications once a job completes.",
    ],
  },
  {
    id: "database-design",
    code: "ARCH_04",
    title: "Database Design: PostgreSQL vs MongoDB",
    subtitle: "Choosing Relational Integrity (Prisma) vs Document Flexibility",
    category: "Data Modeling",
    contextTag: "Applied in: AI Resume Builder, Social App, Webtech Blog, Past Work",
    description:
      "Matching storage engines to data shapes—PostgreSQL + Prisma for interconnected relational graphs and MongoDB for flexible nested documents.",
    flowSteps: [
      "Analyze Access & Join Patterns",
      "PostgreSQL + Prisma (Relational)",
      "MongoDB (Document Nested Data)",
      "Indexing on Filter & Sort Keys",
    ],
    nodes: [
      {
        id: "pg-node",
        label: "PostgreSQL + Prisma",
        layer: "Data / Media",
        protocol: "Typed SQL · Foreign Keys",
        summary: "Used when entities depend heavily on joins and constraints—users, follows, likes, saved posts, and SaaS workflows.",
        decisions: [
          "Use Prisma migrations and typed selects to prevent schema drift.",
          "Index foreign keys and created_at fields for paginated feeds.",
        ],
      },
      {
        id: "mongo-node",
        label: "MongoDB Documents",
        layer: "Data / Media",
        protocol: "BSON · Embedded Arrays",
        summary: "Used when records carry variable nested structures—multi-template resume payloads and blog article documents.",
        decisions: [
          "Embed tightly coupled subsections (like resume blocks) while referencing large user/comment collections cleanly.",
        ],
      },
      {
        id: "media-offload",
        label: "AWS S3 / Cloudinary",
        layer: "Data / Media",
        protocol: "Object Storage + URL Ref",
        summary: "Keep databases strictly for metadata and URLs while images and PDFs live in object storage.",
        decisions: [
          "Never bloat database rows with raw binary files.",
        ],
      },
    ],
    tradeoffs: [
      "Normalized SQL protects relational integrity across social/SaaS actions; document stores iterate faster on evolving nested JSON structures.",
    ],
  },
  {
    id: "janus-video-streaming",
    code: "ARCH_05",
    title: "Live Video Streaming & Monitoring (Janus)",
    subtitle: "Signaling via WebSockets & Media Routing via Janus WebRTC",
    category: "Media & Streaming",
    contextTag: "Applied in: Past Web Developer Work (Concepts Only — No Private Data)",
    description:
      "High-level architectural pattern for real-time monitoring: separating lightweight control signaling (REST + WebSockets) from peer media transport handled by a Janus WebRTC server.",
    flowSteps: [
      "Stream Source Negotiation",
      "WebSocket Signaling (SDP / ICE)",
      "Janus WebRTC Media Gateway",
      "Authorized Viewer Stream",
    ],
    nodes: [
      {
        id: "publisher",
        label: "Media Publisher Client",
        layer: "Client",
        protocol: "WebRTC Media Track",
        summary: "Negotiates session capabilities and publishes live stream tracks only when an authorized session starts.",
        decisions: [
          "Keep media streams independent from standard dashboard REST requests.",
        ],
      },
      {
        id: "signaling",
        label: "Control & Auth Signaling",
        layer: "Gateway",
        protocol: "REST + WebSockets",
        summary: "Handles room authorization, session tokens, and SDP/ICE offer-answer exchange before media flows.",
        decisions: [
          "Verify permissions at session creation so unauthorized clients cannot join a stream room.",
        ],
      },
      {
        id: "janus-sfu",
        label: "Janus WebRTC Gateway",
        layer: "Service",
        protocol: "RTP / ICE / DTLS",
        summary: "Routes live WebRTC media streams from publishers to authorized viewers without routing heavy video bytes through Node.js API handlers.",
        decisions: [
          "Offload real-time media packet forwarding to Janus instead of pushing raw video through HTTP/Node servers.",
        ],
      },
      {
        id: "viewer",
        label: "Authorized Monitor UI",
        layer: "Client",
        protocol: "WebRTC Subscriber",
        summary: "Receives live stream feed with clean disconnect/reconnect fallback states.",
        decisions: [
          "Show clear connection state indicators and recover cleanly on network drops.",
        ],
      },
    ],
    tradeoffs: [
      "Keeping Janus solely focused on media transport while Node.js handles auth and app workflows prevents media traffic from starving REST APIs.",
    ],
  },
  {
    id: "auth-scalability",
    code: "ARCH_06",
    title: "Authentication, AI APIs & Scalability",
    subtitle: "JWT, Google OAuth, OTP Verification & Gemini Proxy Boundaries",
    category: "Security & Architecture",
    contextTag: "Applied in: Resume Builder, Social App, Webtech Blog",
    description:
      "Combining stateless JWT / OAuth sessions, verified OTP onboarding, and server-side AI API boundaries for secure, scalable applications.",
    flowSteps: [
      "OAuth / OTP / Credential Verify",
      "Signed JWT Session Issuance",
      "Protected Backend AI & CRUD Routes",
      "Cloud Storage & Stateless Scale",
    ],
    nodes: [
      {
        id: "auth-methods",
        label: "Auth Flows (JWT / OAuth / OTP)",
        layer: "Gateway",
        protocol: "OAuth 2.0 · SMTP OTP · JWT",
        summary: "Supports Google OAuth in the social app, email OTP verification in Webtech Blog, and JWT-protected API routes.",
        decisions: [
          "Expire OTP tokens quickly and verify email ownership before activating accounts.",
        ],
      },
      {
        id: "ai-proxy",
        label: "Server-Side Gemini API Layer",
        layer: "Service",
        protocol: "HTTPS · Secret Keys on Server",
        summary: "Routes AI resume generation and ATS scoring through backend endpoints rather than exposing provider keys in browser code.",
        decisions: [
          "Sanitize user inputs and enforce structured output schemas on AI responses.",
        ],
      },
      {
        id: "stateless-scale",
        label: "Stateless App + Cloud Assets",
        layer: "Data / Media",
        protocol: "JWT + AWS S3 / Cloudinary",
        summary: "Because sessions use JWT and media lives in AWS S3 / Cloudinary, API servers stay stateless and easy to scale.",
        decisions: [
          "Keep local container filesystems ephemeral.",
        ],
      },
    ],
    tradeoffs: [
      "Stateless JWTs simplify horizontal scaling, while sensitive actions still validate fresh user state in the database.",
    ],
  },
];

export const ENGINEERING_NOTES: NoteArticle[] = [
  {
    id: "understanding-backend-architecture",
    title: "Structuring REST APIs & Workflows in Node.js",
    slug: "understanding-backend-architecture",
    date: "November 2026",
    readTime: "6 min read",
    description:
      "Notes on organizing routes, form/API validation, SMTP email workflows, and database queries in Node.js and Express applications.",
    category: "Backend & APIs",
    externalUrl: "https://webtechversion2.web.app/",
    summaryPoints: [
      "Keeping route handlers focused on request parsing and response status codes",
      "Validating API payloads and responses consistently between frontend and backend",
      "Triggering SMTP email workflows cleanly alongside leave and auth flows",
      "Connecting Node.js services cleanly with PostgreSQL/Prisma and MongoDB",
    ],
    sections: [
      {
        heading: "1. Separating Routes from Application Workflows",
        content:
          "When building SaaS workflows such as attendance, leave management, or blog publishing, placing database queries and email triggers directly inside route handlers quickly makes files hard to maintain. Keeping request parsing in controllers and business workflows in dedicated helper functions makes client-driven updates and bug fixes much simpler.",
      },
      {
        heading: "2. Consistent Form & API Validation",
        content:
          "Validating both incoming requests and API responses avoids subtle UI-level bugs when forms submit incomplete fields or edge-case data. Consistent JSON error shapes also help frontend screens display clear feedback to users.",
        codeSnippet: `// Example Express handler delegating to a workflow service
export const submitWorkflowRequest = async (req, res, next) => {
  try {
    const payload = req.body;
    const record = await createWorkflowRecord(payload);
    return res.status(201).json({ success: true, data: record });
  } catch (error) {
    next(error);
  }
};`,
      },
      {
        heading: "3. SMTP Email Workflows",
        content:
          "In workflows like OTP-verified login and registration or status notifications, SMTP email delivery should handle invalid addresses and transient mail errors cleanly without leaving users stuck in broken states.",
      },
    ],
  },
  {
    id: "websockets-and-janus-realtime",
    title: "Real-Time Features with WebSockets, Socket.IO & Janus",
    slug: "websockets-and-janus-realtime",
    date: "October 2026",
    readTime: "6 min read",
    description:
      "Practical takeaways from working with WebSockets and Janus for live monitoring, and Socket.IO for notifications and active/inactive user status.",
    category: "Real-Time Systems",
    externalUrl: "https://webtechversion2.web.app/",
    summaryPoints: [
      "Why real-time status and notifications fit persistent socket connections better than polling",
      "Tracking user active/inactive status and pushing live notifications with Socket.IO",
      "Combining WebSockets and Janus for live monitoring systems",
      "Handling reconnects and connection cleanup cleanly",
    ],
    sections: [
      {
        heading: "1. Live Notifications & Presence with Socket.IO",
        content:
          "In social and real-time applications, users expect live updates such as notifications and active/inactive status without refreshing the page. Socket.IO allows the server to emit targeted events to connected clients as soon as an interaction occurs.",
        codeSnippet: `// Emitting live notification and presence updates
io.on('connection', (socket) => {
  socket.on('register_user', (userId) => {
    socket.join(userId);
    io.emit('user_status', { userId, active: true });
  });

  socket.on('disconnect', () => {
    // Clean up room & update presence state
  });
});`,
      },
      {
        heading: "2. Live Monitoring with WebSockets & Janus",
        content:
          "For live video streaming in monitoring systems, combining WebSocket signaling with Janus enables low-latency media streams while keeping standard application workflows on REST APIs.",
      },
    ],
  },
  {
    id: "databases-prisma-postgres-mongodb",
    title: "Working with PostgreSQL, MongoDB & Prisma Across Projects",
    slug: "databases-prisma-postgres-mongodb",
    date: "September 2026",
    readTime: "5 min read",
    description:
      "Comparing relational modeling in PostgreSQL with Prisma against document schemas in MongoDB across full-stack applications.",
    category: "Databases & ORM",
    externalUrl: "https://webtechversion2.web.app/",
    summaryPoints: [
      "Modeling relational features like follow/unfollow, saved posts, and comments with Prisma & PostgreSQL",
      "Using MongoDB for flexible document structures in resume builders and blog apps",
      "Designing clean queries that support responsive UI views",
    ],
    sections: [
      {
        heading: "1. Choosing Relational vs Document Models",
        content:
          "Projects with interconnected entities—such as users, followers, posts, likes, comments, and saved posts—map naturally to PostgreSQL tables managed with Prisma.",
      },
      {
        heading: "2. Using MongoDB for Flexible Documents",
        content:
          "For document-centric applications like an AI Resume Builder storing nested resume sections and template history, or a MERN blogging application, MongoDB fits nested structures cleanly.",
      },
    ],
  },
  {
    id: "dsa-fundamentals-in-practice",
    title: "Applying Data Structures While Building Web Apps",
    slug: "dsa-fundamentals-in-practice",
    date: "August 2026",
    readTime: "5 min read",
    description:
      "How ongoing DSA coursework connects to everyday JavaScript and Java problem solving, lookups, and clean frontend state updates.",
    category: "Computer Science",
    externalUrl: "https://webtechversion2.web.app/",
    summaryPoints: [
      "Replacing nested array lookups with Map/object lookups for cleaner UI data handling",
      "Understanding time and space tradeoffs when filtering and rendering lists in React",
      "Ongoing DSA coursework practice alongside full-stack development",
    ],
    sections: [
      {
        heading: "1. Connecting Coursework to Real Code",
        content:
          "Practicing Data Structures & Algorithms alongside building web applications helps develop a habit of checking how data transformations scale as lists of users or posts grow.",
      },
      {
        heading: "2. Avoiding Repeated Nested Lookups",
        content:
          "Instead of running nested Array.find calls inside loops when matching records by ID, indexing items into a JavaScript Map first keeps lookups fast and code readable.",
        codeSnippet: `// Indexing records by ID with Map before mapping UI lists
const itemById = new Map(items.map((item) => [item.id, item]));
const enriched = records.map((record) => ({
  ...record,
  item: itemById.get(record.itemId) || null,
}));`,
      },
    ],
  },
];

// Compatibility exports for /resume page
export const EMPLOYMENT_RECORDS = EXPERIENCE_RECORDS;
export const PROJECT_CASE_FILES = FEATURED_PROJECTS;
export const TECHNICAL_CAPABILITIES = SKILL_DOMAINS.map((domain) => ({
  category: domain.title,
  description: domain.summary,
  skills: domain.skills.map((s) => s.name),
}));
