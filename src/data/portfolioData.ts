import {
  ExperienceRecord,
  ProjectCaseFile,
  SkillCategoryGroup,
  StatItem,
  BlueprintNode,
  JourneyMilestone,
} from "@/types";

export const DOSSIER_META = {
  documentId: "DOC-REF // MS-MERN-8942",
  fileSeries: "ENGINEERING CANDIDATE DOSSIER",
  classification: "VERIFIED FULL STACK ENGINEER",
  revision: "v2026.4",
  statusStamp: "OPEN TO SOFTWARE ENGINEERING ROLES",
  statusTone: "emerald",
  securityStamp: "AUTHENTIC RECORD",
  dateLogged: "2026",
};

export const PERSONAL_INFO = {
  name: "Mohit Sharma",
  title: "Full Stack Software Developer",
  shortRole: "Full Stack Developer",
  experienceSummary: "1.5 Years (Professional & Production)",
  currentCompany: "Optimize Innovation",
  currentRole: "Assistant Software Developer",
  email: "mohit.sharma327043@gmail.com",
  phone: "+91-9625184227",
  location: "Delhi, India",
  blogUrl: "https://mohit-web-dev-portfolio-9vmu.vercel.app/",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  availability: "Available for Software Engineer & Full Stack Roles",
  yearsExperience: "~1.5 Years",
  portraitImage: "/images/mohit_portrait.jpeg",
  heroIntroParagraphs: [
    "Full Stack Software Developer with approximately 1.5 years of professional experience building web applications using the MERN stack and TypeScript.",
    "Currently working as an Assistant Software Developer at Optimize Innovation, contributing to real-time applications, WebRTC-based systems, multi-screen recording solutions and enterprise management platforms.",
    "I enjoy solving practical problems and building scalable, maintainable software."
  ],
  bioHeadline: "Full Stack Developer specializing in MERN stack, real-time distributed systems, and production web applications.",
  shortBio: "Full Stack Developer with approximately 1.5 years of professional software engineering experience specializing in React/Next.js frontends, Node.js/Express backends, MongoDB databases, and low-latency WebSockets/Janus WebRTC streaming engines.",
  aboutParagraphs: [
    "Hello! My name is Mohit Sharma. I am a Full Stack Developer based in Delhi, India. I hold a Bachelor of Computer Applications (BCA) degree from Amity University and have approximately 1.5 years of professional software engineering experience.",
    "Currently, I work as an Assistant Software Developer at Optimize Innovation. In my day-to-day work, I architect real-time desktop-to-admin streaming pipelines using Janus WebRTC Gateway and Socket.io, multi-monitor video capture services, and enterprise modules including Leave Management, IT Asset Management, Productivity Tracking, and Face-Recognition attendance.",
    "Prior to this, I completed a frontend engineering internship at iDESIGN.market, where I optimized React interfaces and helped increase user session engagement by 25%.",
    "I enjoy building software from end to end — from designing clean MongoDB schemas and writing robust Node.js/Express APIs to crafting responsive, accessible user interfaces in React and Next.js. I am particularly interested in real-time WebSockets, low-latency streaming, and clean architectural design.",
    "Currently learning & focusing on: Deepening my understanding of Data Structures & Algorithms, Scalable System Design, Redis caching strategies, and distributed microservices.",
    "My Career Goal: To work with a collaborative, high-standard engineering team on challenging software problems, building systems that scale and deliver real value.",
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University",
    status: "Graduation (2026)",
    year: "2026",
    code: "EDU-BCA-AMITY-2026",
  },
  certification: {
    title: "Full Stack Web Development Certification",
    issuer: "6 Months Intensive Certification Program",
    code: "CERT-FS-MERN-6M",
    status: "Completed",
  },
  quickMetadata: [
    { label: "Location", value: "Delhi, India" },
    { label: "Experience", value: "1.5 Years (Production)" },
    { label: "Current Role", value: "Assistant Software Developer" },
    { label: "Company", value: "Optimize Innovation" },
    { label: "Primary Stack", value: "MERN + TypeScript" },
    { label: "Education", value: "BCA, Amity University (2026)" },
    { label: "Status", value: "Open to Software Engineering Roles & Opportunities" },
  ],
};

export const DOSSIER_STATS: StatItem[] = [
  {
    label: "Production Experience",
    value: "1.5 YRS",
    subtext: "Optimize Innovation & iDESIGN.market",
    iconName: "Briefcase",
    fileRef: "EXP-LOG-01",
  },
  {
    label: "User Engagement Uplift",
    value: "+25%",
    subtext: "Delivered at iDESIGN.market via React optimizations",
    iconName: "TrendingUp",
    fileRef: "METRIC-ENG-25",
  },
  {
    label: "Primary Stack",
    value: "MERN",
    subtext: "Next.js, React, Node.js, Express, MongoDB, TS",
    iconName: "FolderKanban",
    fileRef: "CASE-ARCH-03",
  },
  {
    label: "Academic Degree",
    value: "BCA",
    subtext: "Amity University (2026)",
    iconName: "GraduationCap",
    fileRef: "ACAD-BCA-2026",
  },
];

export const EMPLOYMENT_RECORDS: ExperienceRecord[] = [
  {
    id: "exp-optimize-fulltime",
    fileCode: "REC // OI-FT-2025",
    role: "Assistant Software Developer",
    company: "Optimize Innovation",
    location: "Delhi, India",
    period: "Sep 2025 — Present",
    type: "Full-time",
    current: true,
    keyHighlight: "Janus WebRTC Streaming, Desktop Monitoring, Leave & IT Management Systems",
    responsibilities: [
      "Architected and deployed a low-latency desktop-to-admin live monitoring and streaming engine using Janus WebRTC Gateway and Socket.io, enabling enterprise administrators to monitor multiple employee workstation displays concurrently in real time with sub-second latency.",
      "Engineered an independent background Multi-Screen Video Recording pipeline that captures, compresses, and securely archives employee workstation activity to cloud storage without degrading client system performance.",
      "Developed core full-stack modules for the enterprise Leave Management System, implementing multi-tier approval workflows, automated leave balance computations, and role-based email notifications.",
      "Built feature sets for the IT Management System and Productivity Management System, including device inventory tracking, application usage analytics, and administrative policy controls.",
      "Integrated face-recognition feature modules for automated employee attendance verification and biometric identity authentication against stored records.",
      "Designed robust Node.js/Express RESTful APIs with Zod schema validation, JWT authentication, and MongoDB indexing, ensuring rapid query execution for audit logs and reporting dashboards.",
    ],
    techUsed: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Janus Gateway", "WebSockets / Socket.io", "TypeScript", "Redis", "REST APIs"],
    verificationStamp: "ACTIVE PRODUCTION RECORD",
  },
  {
    id: "exp-optimize-intern",
    fileCode: "REC // OI-INT-2025",
    role: "Assistant Software Developer Intern",
    company: "Optimize Innovation",
    location: "Delhi, India",
    period: "Apr 2025 — Sep 2025",
    type: "Internship",
    current: false,
    keyHighlight: "Reusable UI components & REST endpoints",
    responsibilities: [
      "Built responsive, reusable UI components with React.js and Tailwind CSS across internal administrative dashboards, improving code modularity and UI consistency.",
      "Developed RESTful backend endpoints in Express.js for employee record management and log aggregation.",
      "Implemented client-side caching, optimistic state updates, and robust error boundaries, reducing dashboard loading times.",
      "Collaborated with senior engineers on code reviews, Git branching strategies, and API contract specifications.",
    ],
    techUsed: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Git"],
    verificationStamp: "COMPLETED & PROMOTED",
  },
  {
    id: "exp-idesign-intern",
    fileCode: "REC // IDM-INT-2024",
    role: "Frontend Developer Intern",
    company: "iDESIGN.market",
    location: "Gurugram, India",
    period: "Apr 2024 — Jul 2024",
    type: "Internship",
    current: false,
    keyHighlight: "Increased user session engagement by 25%",
    responsibilities: [
      "Built responsive, interactive React.js interfaces for collaborative design platform, increasing user session engagement by 25%.",
      "Integrated RESTful API services with client-side caching, optimistic UI updates, and role-based route guards.",
      "Contributed to a collaborative social platform with secure JWT-based authentication flows and input validation routines across client forms.",
    ],
    techUsed: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs", "JWT Auth", "Redux"],
    verificationStamp: "VERIFIED COMPLETION",
  },
];

export const SKILL_INVENTORY: SkillCategoryGroup[] = [
  {
    name: "Frontend Development",
    code: "INV-FE",
    iconName: "Layout",
    description: "Modern component architecture, responsive UI, state management, and styling",
    skills: [
      { name: "JavaScript (ES6+)", level: "Advanced", highlight: true, categoryTag: "Language" },
      { name: "TypeScript", level: "Advanced", highlight: true, categoryTag: "Language" },
      { name: "React.js", level: "Advanced", highlight: true, categoryTag: "Library" },
      { name: "Next.js (14/15)", level: "Advanced", highlight: true, categoryTag: "Framework" },
      { name: "HTML5", level: "Advanced", highlight: true, categoryTag: "Core" },
      { name: "CSS3", level: "Advanced", highlight: true, categoryTag: "Core" },
      { name: "Tailwind CSS", level: "Advanced", highlight: true, categoryTag: "Styling" },
      { name: "Bootstrap 5", level: "Proficient", categoryTag: "UI System" },
      { name: "Material UI", level: "Proficient", categoryTag: "UI System" },
      { name: "Redux Toolkit", level: "Advanced", highlight: true, categoryTag: "State" },
      { name: "Zustand", level: "Advanced", highlight: true, categoryTag: "State" },
      { name: "Responsive Design", level: "Advanced", categoryTag: "Design" },
    ],
  },
  {
    name: "Backend & Real-Time Logic",
    code: "INV-BE",
    iconName: "Server",
    description: "RESTful API design, real-time live streaming, authentication, and validation",
    skills: [
      { name: "Node.js", level: "Advanced", highlight: true, categoryTag: "Runtime" },
      { name: "Express.js", level: "Advanced", highlight: true, categoryTag: "Framework" },
      { name: "RESTful API Design", level: "Advanced", highlight: true, categoryTag: "Architecture" },
      { name: "WebSockets", level: "Advanced", highlight: true, categoryTag: "Protocol" },
      { name: "Socket.io (Live Multi-Monitor Streaming & Chat)", level: "Advanced", highlight: true, categoryTag: "Real-Time" },
      { name: "Janus Gateway / WebRTC Streaming", level: "Advanced", highlight: true, categoryTag: "Streaming" },
      { name: "JWT Authentication", level: "Advanced", highlight: true, categoryTag: "Security" },
      { name: "RBAC (Role-Based Access Control)", level: "Advanced", categoryTag: "Security" },
      { name: "Zod Schema Validation", level: "Advanced", highlight: true, categoryTag: "Validation" },
    ],
  },
  {
    name: "Databases & Caching",
    code: "INV-DB",
    iconName: "Database",
    description: "Document models, relational databases, query optimization, and in-memory caching",
    skills: [
      { name: "MongoDB", level: "Advanced", highlight: true, categoryTag: "NoSQL DB" },
      { name: "Mongoose ODM", level: "Advanced", highlight: true, categoryTag: "ODM" },
      { name: "PostgreSQL", level: "Proficient", highlight: true, categoryTag: "SQL DB" },
      { name: "Prisma ORM", level: "Proficient", categoryTag: "ORM" },
      { name: "Redis (In-Memory Caching & Session Sync)", level: "Proficient", highlight: true, categoryTag: "In-Memory" },
      { name: "Query Optimization", level: "Advanced", categoryTag: "Database" },
      { name: "Compound Indexing", level: "Advanced", categoryTag: "Database" },
    ],
  },
  {
    name: "DevOps, Tools & Infrastructure",
    code: "INV-OPS",
    iconName: "Cloud",
    description: "Version control workflows, containerization, cloud hosting, and environments",
    skills: [
      { name: "Git", level: "Advanced", highlight: true, categoryTag: "VCS" },
      { name: "GitHub", level: "Advanced", highlight: true, categoryTag: "VCS" },
      { name: "Docker", level: "Proficient", highlight: true, categoryTag: "DevOps" },
      { name: "Postman", level: "Advanced", categoryTag: "API Testing" },
      { name: "AWS (S3, EC2 Basics)", level: "Proficient", highlight: true, categoryTag: "Cloud" },
      { name: "Vercel", level: "Advanced", categoryTag: "Hosting" },
      { name: "Render", level: "Advanced", categoryTag: "Hosting" },
      { name: "Firebase Hosting & DB", level: "Advanced", categoryTag: "BaaS" },
      { name: "Linux environment", level: "Proficient", categoryTag: "OS" },
    ],
  },
  {
    name: "Languages & CS Fundamentals",
    code: "INV-CS",
    iconName: "Code2",
    description: "Core programming languages, algorithmic problem solving, and OOP paradigms",
    skills: [
      { name: "JavaScript", level: "Advanced", highlight: true, categoryTag: "Language" },
      { name: "TypeScript", level: "Advanced", highlight: true, categoryTag: "Language" },
      { name: "Java", level: "Proficient", categoryTag: "Language" },
      { name: "Data Structures & Algorithms", level: "Advanced", highlight: true, categoryTag: "CS Core" },
      { name: "Object-Oriented Programming (OOP)", level: "Advanced", highlight: true, categoryTag: "CS Core" },
      { name: "Database Normalization", level: "Advanced", categoryTag: "CS Core" },
    ],
  },
];

export interface SkillCategoryClean {
  category: string;
  iconName: 'Layout' | 'Server' | 'Database' | 'Radio' | 'Wrench';
  description: string;
  skills: string[];
}

export const TECH_SKILLS_CATEGORIES: SkillCategoryClean[] = [
  {
    category: "Frontend",
    iconName: "Layout",
    description: "Component-driven user interfaces, modern frontend frameworks, and responsive design systems",
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "Backend",
    iconName: "Server",
    description: "Server architecture, RESTful API design, middleware pipelines, and validation",
    skills: ["Node.js", "Express.js"],
  },
  {
    category: "Database",
    iconName: "Database",
    description: "Document data modeling, schema validation, and optimized indexing",
    skills: ["MongoDB"],
  },
  {
    category: "Real-time Technologies",
    iconName: "Radio",
    description: "Bi-directional event buses, low-latency media streaming, and live synchronization",
    skills: ["WebSockets", "WebRTC", "Socket.IO"],
  },
  {
    category: "Tools",
    iconName: "Wrench",
    description: "Version control, containerized workflows, and API testing suites",
    skills: ["Git", "GitHub", "Docker", "Postman"],
  },
];

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
  location: string;
  description: string;
  highlights: string[];
}

export const EDUCATION_RECORDS: EducationEntry[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University",
    period: "2023 — 2026",
    status: "Graduation (2026)",
    location: "Noida / Delhi NCR, India",
    description:
      "Comprehensive computer science curriculum focused on software development foundations, data structures, algorithm design, object-oriented programming, and database management systems.",
    highlights: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems & Normalization",
      "Software Engineering & Web Technologies",
    ],
  },
  {
    degree: "Full Stack Web Development Certification",
    institution: "6 Months Intensive Certification Program",
    period: "2023 — 2024",
    status: "Completed",
    location: "Online / Practical Lab",
    description:
      "Rigorous hands-on engineering program covering end-to-end full stack web architecture using the MERN stack (MongoDB, Express.js, React.js, Node.js) and modern production practices.",
    highlights: [
      "MERN Stack Architecture & RESTful APIs",
      "Component Lifecycle & State Management",
      "Authentication & Security Patterns",
      "Deployment Pipelines & Version Control",
    ],
  },
];

export const PROJECT_CASE_FILES: ProjectCaseFile[] = [
  {
    id: "ai-resume-builder",
    fileRefNumber: "FILE-CASE // 001-AI",
    title: "AI Resume Builder & Career Tracker",
    tagline: "Full-Stack SaaS Platform with Gemini AI Resume Generation & DB Version Tracking",
    category: "Real-Time / AI",
    status: "LIVE SAAS",
    problem: "Job seekers need an intelligent, automated way to create, customize, and maintain multiple role-specific resumes while tracking revisions over time.",
    solution: "Built a full-stack SaaS platform utilizing the Google Gemini AI API to generate tailored, ATS-compliant resumes, persist document state in MongoDB, and track revision history seamlessly with Next.js App Router.",
    architecture: "React.js, Next.js, TypeScript, Node.js, Tailwind CSS, Gemini AI API, MongoDB, Vercel",
    contribution: "Engineered the AI generation workflow with prompt engineering, resume detail persistence in MongoDB, responsive UI with Tailwind CSS, and edge deployment on Vercel.",
    result: "Deployed production SaaS application featuring AI-assisted resume generation, real-time preview, and database revision tracking.",
    techStack: ["Next.js", "React.js", "TypeScript", "Node.js", "Tailwind CSS", "Gemini API", "MongoDB", "Vercel"],
    imagePath: "/images/project_resume_builder.jpg",
    liveUrl: "https://ai-resume-builder-omega-ochre.vercel.app",
    githubUrl: "https://github.com", // TODO: Replace with your specific GitHub repository for AI Resume Builder
    metrics: "AI Resume Generation & Database Revision Tracking",
    architectureHighlights: [
      "AI Prompt Engine powered by Google Gemini API",
      "Next.js App Router with Server-Side Rendering and API Routes",
      "MongoDB Database Persistence & Document Change Tracking",
      "Responsive, clean UI styled with modern Tailwind CSS",
    ],
  },
  {
    id: "social-media-platform",
    fileRefNumber: "FILE-CASE // 002-RTS",
    title: "Real-Time Scalable Social Platform",
    tagline: "Full-Stack Social Networking Application with Socket.io, Redis & AWS S3",
    category: "Full Stack",
    status: "LIVE SAAS",
    problem: "Modern social applications require instantaneous multi-user interaction, sub-millisecond session validation, and resilient multimedia asset delivery under high concurrent loads.",
    solution: "Architected a full-featured real-time social platform featuring Socket.io event communication, sub-millisecond Redis caching, secure AWS S3 cloud media storage, and compound-indexed MongoDB schemas.",
    architecture: "React.js, Node.js, Express.js, MongoDB, Socket.io, Redis, AWS S3, Tailwind CSS, Firebase",
    contribution: "Built real-time messaging and notification engine via Socket.io, Redis caching layer for sessions, AWS S3 multi-media upload integration, and structured MVC Express backend.",
    result: "High-performance real-time social networking platform with cloud media storage and low-latency feeds.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Redis", "AWS S3", "Tailwind CSS"],
    imagePath: "/images/project_social_media.jpg",
    liveUrl: "https://socialmedia-cbf5f.web.app",
    githubUrl: "https://github.com", // TODO: Replace with your specific GitHub repository for Social Media Platform
    metrics: "Real-Time WebSockets, Redis Cache & AWS S3 Storage",
    architectureHighlights: [
      "Socket.io Real-Time Event Communication for Chat & Feeds",
      "Redis In-Memory Caching & Distributed Session Synchronization",
      "AWS S3 Cloud Media Storage for High-Resolution Images & Videos",
      "Compound Indexing & Query Optimization on MongoDB Collections",
    ],
  },
  {
    id: "webtech-blog-webapp",
    fileRefNumber: "FILE-CASE // 003-BLOG",
    title: "WebTech Blog WebApp",
    tagline: "Modern Content Publishing Platform with Full CRUD, Engagement Tools & OTP Auth",
    category: "Full Stack",
    status: "PRODUCTION DEPLOYED",
    problem: "Content platforms require secure, passwordless authentication methods, intuitive authoring tools, and interactive reader engagement metrics.",
    solution: "Developed a comprehensive blogging platform with full CRUD capabilities, rich interaction tools (likes, comments, bookmarking), visual Chart.js readership metrics, and secure OTP-based email verification.",
    architecture: "React.js, Node.js, Express.js, MongoDB, Tailwind CSS, Chart.js, Nodemailer",
    contribution: "Implemented two-factor OTP verification for authentication, full CRUD markdown blog authoring, interactive social engagement features, and Chart.js analytics dashboards.",
    result: "Deployed production blog web application with OTP authentication and readership engagement metrics.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Chart.js"],
    imagePath: "/images/project_blog_otp.jpg",
    liveUrl: "https://webtechversion2.web.app/",
    githubUrl: "https://github.com", // TODO: Replace with your specific GitHub repository for WebTech Blog WebApp
    metrics: "Secure OTP Login/Signup & Blog Engagement Analytics",
    architectureHighlights: [
      "Secure Two-Factor OTP Verification for Sign Up & Authentication",
      "Full CRUD Operations with Markdown Support and Category Tagging",
      "Interactive Engagement: Real-Time Likes, Comments, and Bookmark/Save",
      "Chart.js Visual Engagement Analytics for Post Authors",
    ],
  },
];

export const SYSTEM_BLUEPRINT_NODES: BlueprintNode[] = [
  {
    id: "client-layer",
    name: "01. CLIENT TIER",
    type: "Frontend / Presentation",
    protocol: "HTTPS / WSS",
    iconName: "Monitor",
    tech: "Next.js 14/15 / React.js / TypeScript / Tailwind CSS",
    role: "Fast, responsive client interface with state handling, server rendering, and real-time live displays.",
    latency: "< 30ms (Edge)",
    details: [
      "React component hierarchy with TypeScript type safety",
      "Optimistic UI updates and responsive Tailwind layouts",
      "Real-time WebSocket event listeners for streaming",
    ],
  },
  {
    id: "api-cluster",
    name: "02. API & SERVER LOGIC",
    type: "Application Server",
    protocol: "REST / JSON",
    iconName: "Server",
    tech: "Node.js / Express.js / TypeScript",
    role: "RESTful API endpoints handling JWT authentication, RBAC authorization, and Zod schema validations.",
    latency: "< 45ms (Execution)",
    details: [
      "JWT authentication & Role-Based Access Control (RBAC)",
      "Zod schema validation before database execution",
      "Modular controller-service-route architecture",
    ],
  },
  {
    id: "socket-engine",
    name: "03. REAL-TIME ENGINE",
    type: "Real-Time Bus",
    protocol: "WebSockets / Socket.io",
    iconName: "Radio",
    tech: "Socket.io / WebSockets",
    role: "Bi-directional event engine broadcasting live multi-display video streams, chat messages, and room events.",
    latency: "< 25ms (Live Sync)",
    details: [
      "Live multi-monitor streaming pipeline",
      "Real-time chat and activity event broadcasting",
      "Independent multi-screen video recording support",
    ],
  },
  {
    id: "redis-cache",
    name: "04. IN-MEMORY CACHE",
    type: "Cache & Session",
    protocol: "RESP (TCP)",
    iconName: "Zap",
    tech: "Redis In-Memory Key-Value",
    role: "Sub-millisecond caching for frequent queries, session verification, and Socket.io state synchronization.",
    latency: "< 2ms (RAM)",
    details: [
      "In-memory caching for high-frequency queries",
      "Session verification and rate limit tracking",
      "Fast data synchronization across services",
    ],
  },
  {
    id: "primary-db",
    name: "05. PRIMARY DATABASE",
    type: "Persistent Storage",
    protocol: "Mongo Wire / PostgreSQL",
    iconName: "Database",
    tech: "MongoDB / Mongoose ODM / PostgreSQL / Prisma",
    role: "ACID-compliant document and relational storage with compound indexing and query optimization.",
    latency: "< 10ms (Indexed)",
    details: [
      "Compound indexing on frequently filtered fields",
      "Mongoose schema validation and model relationships",
      "Query optimization for activity logs and user records",
    ],
  },
  {
    id: "cloud-storage",
    name: "06. CLOUD & DEVOPS",
    type: "Cloud Infrastructure",
    protocol: "HTTPS / S3 API",
    iconName: "Cloud",
    tech: "AWS S3 / Docker / Vercel / Render / Firebase",
    role: "Cloud asset storage, containerized environments, and automated continuous deployments.",
    latency: "Global Cloud CDN",
    details: [
      "AWS S3 for secure media image and video storage",
      "Docker containerization and Git/GitHub workflows",
      "Vercel and Render for production hosting and deployments",
    ],
  },
];

export const DEVELOPER_JOURNEY: JourneyMilestone[] = [
  {
    id: "step-1",
    code: "PHASE // 01",
    phase: "Certification & Foundations",
    title: "Full Stack Web Development Certification",
    timeline: "2023 — 2024",
    iconName: "Award",
    keyFocus: "Get Familier With Full stack web development Through a 6 months Certification cource",
    skillsAcquired: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"],
    statusBadge: "COMPLETED",
  },
  {
    id: "step-2",
    code: "PHASE // 02",
    phase: "Academic & Full Stack Mastery",
    title: "BCA at Amity University & MERN Mastery",
    timeline: "2023 — 2026",
    iconName: "GraduationCap",
    keyFocus: "Graduation with BCA Degree and also Full Stack Web Development mastery. Deep dive into React.js, Node.js, Express, MongoDB, RESTful APIs, and Tailwind CSS.",
    skillsAcquired: ["BCA Degree", "MERN Stack", "RESTful APIs", "Tailwind CSS", "Data Structures", "Database Normalization"],
    statusBadge: "DEGREE (2026)",
  },
  {
    id: "step-3",
    code: "PHASE // 03",
    phase: "Current Production & System Design",
    title: "Advanced System Design & Industry Role",
    timeline: "2026 (Current)",
    iconName: "Briefcase",
    keyFocus: "Actively learning advanced System Design, distributed architectures, Next.js 15, and competitive problem-solving in DSA.and Also Doing a Job as well",
    skillsAcquired: ["Live Streaming", "WebSockets", "Multi-Screen Capture", "System Design", "Next.js 15", "Redis"],
    statusBadge: "ACTIVE PRODUCTION ROLE",
  },
];

// Backwards-compatible aliases for any components
export const PROJECTS = PROJECT_CASE_FILES.map((p) => ({
  id: p.id,
  title: p.title,
  tagline: p.tagline,
  description: p.problem,
  category: p.category,
  techStack: p.techStack,
  features: p.architectureHighlights,
  liveUrl: p.liveUrl,
  githubUrl: p.githubUrl,
  imagePath: p.imagePath,
  featured: true,
  status: p.status,
  highlights: p.architectureHighlights,
  architectureDetails: p.architecture,
}));

export const EXPERIENCES = EMPLOYMENT_RECORDS.map((e) => ({
  id: e.id,
  role: e.role,
  company: e.company,
  companyUrl: "https://optimizeinnovation.com",
  location: e.location,
  period: e.period,
  type: e.type,
  current: e.current,
  highlights: e.responsibilities,
  techStack: e.techUsed,
  metrics: e.keyHighlight,
}));

export const STATS = [
  { label: "Production Experience", value: "1", unit: "Years" },
  { label: "User Engagement Uplift", value: "25%", unit: "Boost" },
  { label: "Primary Stack", value: "MERN", unit: "Stack" },
  { label: "Amity University", value: "BCA", unit: "2026" },
];

export const SKILL_CATEGORIES = SKILL_INVENTORY.map((c) => ({
  title: c.name,
  skills: c.skills.map((s) => ({ name: s.name, level: 90, highlight: s.highlight })),
}));

export const ARCHITECTURE_PRINCIPLES = [
  {
    title: "Clean APIs & Schema Validation",
    description: "RESTful architecture with JWT authentication, RBAC authorization, and Zod validation.",
    icon: "Layers",
  },
  {
    title: "Real-Time Streaming & WebSockets",
    description: "Low-latency Socket.io pipelines for live multi-screen streaming and recording.",
    icon: "Radio",
  },
  {
    title: "Optimized Persistence & Caching",
    description: "MongoDB compound indexing, Redis caching, and AWS S3 cloud media storage.",
    icon: "Database",
  },
];
