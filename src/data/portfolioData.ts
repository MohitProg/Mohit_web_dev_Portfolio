export interface ProjectCaseFile {
  id: string;
  projectNumber: string;
  title: string;
  tagline: string;
  category: 'Full-Stack' | 'Backend / Systems' | 'Frontend / UI' | string;
  filterCategory: 'full-stack' | 'backend' | 'frontend' | string;
  description: string;
  problem: string;
  solution?: string;
  architectureSummary: string;
  architecturePoints: string[];
  architectureHighlights?: string[];
  engineeringDecisions: string[];
  technicalChallenges: string[];
  implementationDetails: string[];
  lessonsLearned: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  mockupType: 'resume' | 'social' | 'blog' | 'streaming' | 'chat' | 'dashboard' | 'vault' | string;
  fileRefNumber?: string;
  imagePath?: string;
  status?: string;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  current: boolean;
  responsibilities: string[];
  techUsed: string[];
}

export interface NoteArticle {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  description: string;
  category: string;
  summaryPoints: string[];
  sections: {
    heading: string;
    content: string;
    codeSnippet?: string;
  }[];
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Mohit Sharma",
  monogram: "MS",
  role: "Full-Stack Web Developer & Software Developer",
  title: "Full Stack Web Developer",
  bioHeadline: "Full Stack Web Developer & Software Developer",
  currentCompany: "Optimize Innovation",
  availability: "Available for Full-Stack & Web Developer Roles",
  portraitImage: "/images/mohit_portrait.jpeg",
  blogUrl: "https://webtechversion2.web.app",
  specialization: "Full-Stack Web Development & Enterprise Systems",
  headline: "Building scalable web applications and enterprise systems.",
  heroEyebrow: "FULL-STACK WEB DEVELOPER / SOFTWARE ENGINEER",
  heroDescription:
    "Software Developer with 1.5+ year of hands-on experience building web applications and enterprise systems. Specialized in full-stack web development, real-time architectures, modern React, Node.js, TypeScript, and high-performance databases. BCA graduate from Amity University.",
  currentFocus:
    "Engineering real-time WebSocket pipelines, Redis caching, full-stack web architectures, and high-concurrency enterprise streaming systems.",
  availabilityBadge: "Available for Full-Stack & Web Developer roles",
  email: "mohit.sharma327043@gmail.com",
  phone: "+91-9625184227",
  location: "Delhi, India",
  githubUrl: "https://github.com/MohitProg",
  linkedinUrl: "https://www.linkedin.com/in/mohit-sharma-3251722a9/",
  certification: {
    title: "Full Stack Web Development Certification",
    issuer: "6-Month Certification Course",
    year: "2024",
    status: "Completed",
  },
  dsaCertification: {
    title: "DSA Certification",
    issuer: "Apna College",
    year: "2024",
    status: "Completed",
  },
  quickMetadata: [
    { label: "Role", value: "Full Stack Web Developer" },
    { label: "Specialization", value: "Full-Stack Web Systems" },
    { label: "Location", value: "Delhi, India" },
    { label: "Experience", value: "1+ Years Hands-on" },
  ],
  coreStack: [
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Socket.io",
    "Tailwind CSS",
  ],
  additionalTech: [
    "Redux Toolkit",
    "Zustand",
    "Prisma ORM",
    "WebSockets",
    "AWS (S3, EC2 basics)",
    "Docker",
    "Git",
    "Postman",
    "Linux",
  ],
  metadata: [
    { label: "Role", value: "Full-Stack Web Developer" },
    { label: "Specialization", value: "Full-Stack Web Systems" },
    { label: "Location", value: "Delhi, India" },
    { label: "Experience", value: "1.5+ Years Hands-on" },
  ],
  currentlyExploring: [
    {
      title: "Data Structures & Algorithms",
      detail: "Strengthening problem solving across trees, graphs, dynamic programming, and algorithmic complexity.",
    },
    {
      title: "Full-Stack Scalability & Redis Caching",
      detail: "Designing distributed caching patterns, WebSocket pub/sub scaling, and sub-second data synchronization.",
    },
    {
      title: "Relational & Document Databases",
      detail: "Optimizing PostgreSQL queries with Prisma ORM, advanced MongoDB compound indexing, and database normalization.",
    },
    {
      title: "DevOps & Cloud Deployment",
      detail: "Containerizing web services with Docker, managing AWS S3 storage buckets, and configuring CI/CD pipelines.",
    },
    {
      title: "Object-Oriented Programming & Java",
      detail: "Mastering OOP principles, clean code patterns, and strong-typing architectures across large codebases.",
    },
  ],
  aboutBio: [
    "I'm a Software Developer with 1+ year of hands-on experience building web applications and enterprise systems. I specialize in full-stack web development using modern JavaScript/TypeScript, React.js, Next.js, Node.js, Express.js, and both SQL/NoSQL databases.",
    "Currently contributing to enterprise platforms at Optimize Innovation, where I engineer low-latency live streaming modules, multi-screen video recording pipelines, and real-time bi-directional APIs. BCA student at Amity University, Delhi.",
  ],
  education: Object.assign(
    [
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Amity University, Delhi",
        year: "2026",
        period: "Graduation 2026",
        status: "Graduation 2026",
        location: "Delhi, India",
        details: "Comprehensive computer science and software development curriculum including Data Structures & Algorithms, Object-Oriented Programming (Java), Database Management Systems (SQL), and Computer Networks.",
      },
      {
        degree: "Full Stack Web Development Certification",
        institution: "6-Month Certification Course",
        year: "2024",
        period: "Completed",
        status: "Certified",
        location: "Practical Lab",
        details: "Intensive 6-month curriculum covering end-to-end web engineering: React.js, Node.js, Express.js, MongoDB, RESTful APIs, JWT authentication, state management, and cloud deployment.",
      },
      {
        degree: "DSA Certification",
        institution: "Apna College",
        year: "2024",
        period: "Ongoing",
        status: "Certified",
        location: "Online",
        details: "Deep dive into Data Structures & Algorithms, algorithmic problem-solving techniques, time/space complexity analysis, and coding interview preparation.",
      },
    ],
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Amity University, Delhi",
      year: "2026",
      period: "Graduation 2026",
      status: "Graduation 2026",
      location: "Delhi, India",
    }
  ),
};

export const FEATURED_PROJECTS: ProjectCaseFile[] = [
  {
    id: "ai-resume-builder",
    projectNumber: "01",
    title: "AI Resume Builder & Resume Tracker",
    tagline: "Intelligent resume creation, database persistence, and career revision tracker",
    category: "Full-Stack / Web Development",
    filterCategory: "full-stack",
    description:
      "A full-stack web application that lets users fill in their details, generate an ATS-optimized resume with AI assistance, store it in a database, and track resume changes and updates over time.",
    problem:
      "Job seekers frequently struggle to format ATS-compliant resumes, re-enter details repeatedly, and manage different customized versions across various job applications.",
    solution:
      "Engineered an interactive multi-step resume builder interface with AI-powered content enhancements, persistent cloud storage for user profiles, and an audit trail tracking resume modifications.",
    architectureSummary:
      "React.js single-page application styled with Tailwind CSS, TypeScript contracts for resume schema validation, Node.js backend managing AI prompt generation and database persistence.",
    architecturePoints: [
      "Dynamic interactive form components with real-time live preview rendering",
      "AI-assisted summary and bullet-point generation integrated seamlessly into the editing flow",
      "Database schema designed to store multiple resume versions, revision timestamps, and export configurations",
      "Client-side PDF compilation pipeline for instantaneous high-resolution resume exports",
      "State preservation ensuring form progress is never lost during editing sessions",
    ],
    architectureHighlights: [
      "AI-assisted resume bullet generation tailored to target roles",
      "Database revision tracking for comparing different resume versions",
      "Fast client-side rendering with full responsive support",
    ],
    engineeringDecisions: [
      "Implemented modular resume section components to allow flexible drag-and-drop reordering of education, skills, and experience blocks",
      "Adopted strict TypeScript typing across resume schemas to prevent missing field errors during PDF document generation",
      "Used debounced auto-save triggers to minimize database writes while maintaining an effortless user editing experience",
    ],
    technicalChallenges: [
      "Ensuring consistent print and PDF pagination across varying content lengths without awkward page-break splits",
      "Sanitizing user inputs while allowing rich text formatting for bullet points and descriptions",
    ],
    implementationDetails: [
      "Dynamic form validation ensuring required contact coordinates and dates are filled prior to export",
      "Database indexing on user IDs and updated timestamps for instantaneous history retrieval",
      "Tailwind CSS print stylesheets specifically configured for pixel-perfect standard letter and A4 printing",
    ],
    lessonsLearned: [
      "Designing flexible data models early enables seamless additions of new resume sections and templates",
      "AI assistance works best as an inline suggestion companion rather than fully automated generation",
    ],
    techStack: ["React.js", "TypeScript", "Node.js", "Tailwind CSS", "RESTful APIs"],
    githubUrl: "https://github.com/MohitProg",
    liveUrl: "https://ai-resume-builder-omega-ochre.vercel.app/",
    imagePath: "/images/project_resume_builder.jpg",
    mockupType: "resume",
  },
  {
    id: "realtime-social-media",
    projectNumber: "02",
    title: "Real-Time Social Media Application",
    tagline: "Full-stack social platform with live Socket.io communication, Redis caching, and AWS S3 media storage",
    category: "Full-Stack / Web Development",
    filterCategory: "full-stack",
    description:
      "A full-stack social media application engineered with clean architecture, sub-second real-time messaging and notifications via Socket.io, Redis caching, and AWS S3 media storage.",
    problem:
      "Social platforms demand instantaneous feed updates, live notifications, and low-latency direct messaging while handling large media uploads without choking database query performance.",
    solution:
      "Designed a clean layered architecture using Next.js for server-rendered feeds, Express.js for REST endpoints, Redis for in-memory session caching, Socket.io for live events, and AWS S3 for media uploads.",
    architectureSummary:
      "Next.js client with optimistic UI updates; Node.js/Express.js backend leveraging PostgreSQL via Prisma ORM for relational integrity, Redis for real-time pub/sub, and AWS S3 buckets for image and video assets.",
    architecturePoints: [
      "Full-stack social media application designed with clean architecture and clear service separation",
      "Next.js frontend delivering fast initial page loads and responsive, reactive user interfaces",
      "PostgreSQL relational database modeled with Prisma ORM for users, followers, posts, likes, and comments",
      "Redis in-memory caching layer accelerating feed queries and managing real-time Socket.io socket states",
      "AWS S3 integration utilizing secure pre-signed URLs for direct image and video uploads",
    ],
    architectureHighlights: [
      "Real-time messaging and notifications powered by Socket.io and Redis pub/sub",
      "Scalable media storage pipeline with AWS S3 pre-signed upload URLs",
      "Relational data model in PostgreSQL with Prisma ORM and compound indexes",
    ],
    engineeringDecisions: [
      "Offloaded media storage to AWS S3 with pre-signed URLs, preventing server bandwidth exhaustion during concurrent media uploads",
      "Employed Redis caching for high-traffic user feeds to cut relational database read loads by over 60%",
      "Adopted JWT authentication with role-based access control and refresh token rotation",
    ],
    technicalChallenges: [
      "Synchronizing real-time notifications across multiple active socket sessions when a user is logged in on multiple tabs",
      "Handling race conditions on concurrent like/unlike interactions with atomic database increments",
    ],
    implementationDetails: [
      "Socket.io namespaces and room partitioning for direct messages and post comment streams",
      "Cursor-based infinite scroll pagination for user feeds to ensure consistent response times regardless of dataset size",
      "Image compression middleware optimizing media before persistent S3 bucket storage",
    ],
    lessonsLearned: [
      "Separating real-time event broadcasting from persistent relational storage keeps backend services clean and scalable",
      "Pre-signed URLs are the gold standard for cloud media uploads in modern web architectures",
    ],
    techStack: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Redis", "Socket.io", "AWS S3"],
    githubUrl: "https://github.com/MohitProg",
    liveUrl: "https://ai-social-media-web-app.vercel.app/",
    imagePath: "/images/project_social_media.jpg",
    mockupType: "social",
  },
  {
    id: "webtech-blog-webapp",
    projectNumber: "03",
    title: "WebTech Blog WebApp",
    tagline: "Full-stack blogging platform with CRUD operations, engagement metrics, and OTP-verified authentication",
    category: "Full-Stack / Web Development",
    filterCategory: "full-stack",
    description:
      "A full-stack blogging platform supporting complete create, read, update, and delete (CRUD) capabilities, likes, comments, save features, and secure OTP-verified login and signup.",
    problem:
      "Content platforms require intuitive authoring workflows alongside robust identity verification to eliminate bot registrations and safeguard published material.",
    solution:
      "Built a MERN stack application featuring an interactive markdown editor, atomic engagement tracking, and an automated OTP email verification lifecycle using Nodemailer.",
    architectureSummary:
      "React.js frontend with dynamic category taxonomy; Node.js/Express.js REST API with JWT authorization; MongoDB database with Mongoose ODM and compound indexing.",
    architecturePoints: [
      "Complete CRUD functionality for authoring, publishing, updating, and categorizing blog posts",
      "Secure Two-Factor OTP authentication flow using Nodemailer to verify author identities during login and signup",
      "Interactive reader features including atomic likes, comments, and post bookmarking/saving",
      "MongoDB database modeled with distinct schemas for Users, Posts, Comments, and Category tags",
      "Express.js RESTful API endpoints with structured error handling, JWT tokens, and input validation",
    ],
    architectureHighlights: [
      "OTP-verified authentication flow with automated expiration windows",
      "Full CRUD authoring engine with category filtering and search",
      "Atomic MongoDB updates for concurrent likes, comments, and bookmarks",
    ],
    engineeringDecisions: [
      "Utilized compound indexes on post creation dates and category slugs to ensure fast feed queries even as database size grows",
      "Implemented JWT session tokens with HTTP-only security considerations to protect author accounts",
      "Structured Express controllers with centralized error-handling middleware to prevent unhandled promise rejections",
    ],
    technicalChallenges: [
      "Building a reliable OTP delivery and verification lifecycle with automated expiration windows and resend throttling",
      "Designing atomic update operations in MongoDB for concurrent post like and save counts without race conditions",
    ],
    implementationDetails: [
      "Markdown formatting support allowing authors to write articles with formatted code blocks and headers",
      "Category and tag filtering allowing readers to explore posts by topic (Web Dev, Architecture, JavaScript)",
      "Clean read-time calculator computing reading durations dynamically from word counts",
    ],
    lessonsLearned: [
      "Database schema design early on directly influences how easily new social engagement features can be added later",
      "Clear separation of business logic in service layers makes Express controllers straightforward to maintain",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS", "RESTful APIs", "JWT"],
    githubUrl: "https://github.com/MohitProg",
    liveUrl: "https://webtechversion2.web.app/",
    imagePath: "/images/project_blog_otp.jpg",
    mockupType: "blog",
  },
  {
    id: "enterprise-streaming-recording",
    projectNumber: "04",
    title: "Live Streaming & Multi-Screen Recording Pipeline",
    tagline: "Low-latency workstation streaming and multi-monitor video recording for enterprise employee management",
    category: "Backend & Systems",
    filterCategory: "backend",
    description:
      "An enterprise system built at Optimize Innovation featuring a low-latency Live Streaming module for multi-workstation displays and an independent Multi-Screen Video Recording pipeline.",
    problem:
      "Enterprise management platforms require real-time visibility across employee workstation displays and reliable background multi-monitor video recording without degrading workstation CPU or memory performance.",
    solution:
      "Engineered an independent video capture and encoding pipeline with low-latency WebSocket live streaming channels and bi-directional REST APIs for real-time synchronization.",
    architectureSummary:
      "Node.js, Express, and WebSocket architecture coordinating multi-screen capture streams, efficient chunked video encoding, and persistent MongoDB metadata storage.",
    architecturePoints: [
      "Low-latency Live Streaming module for real-time streaming from multiple workstation displays at once",
      "Independent Multi-Screen Video Recording pipeline capturing, encoding, and securely storing multi-monitor activity",
      "Real-time WebSocket and REST APIs engineered for bi-directional data synchronization and live connections",
      "Engineered to operate continuously without degrading workstation system performance or causing network throttling",
      "Administrative dashboard screens with client-side caching and error boundaries for auditing streams",
    ],
    architectureHighlights: [
      "Low-latency multi-display live streaming module",
      "Independent background video recording pipeline for multi-monitor setups",
      "Bi-directional WebSocket & REST APIs for enterprise data synchronization",
    ],
    engineeringDecisions: [
      "Architected recording pipelines as detached background workers to guarantee zero UI interference for active workstations",
      "Employed chunked stream transmission to maintain minimal memory footprints during continuous recording sessions",
      "Implemented heartbeat reconnection handlers on WebSocket streams to recover from transient corporate network drops",
    ],
    technicalChallenges: [
      "Handling multi-monitor desktop capture across heterogeneous workstation resolutions without visual distortion",
      "Balancing high-fidelity video capture encoding with minimal CPU utilization",
    ],
    implementationDetails: [
      "Binary WebSocket event routing for efficient low-overhead frame transmission",
      "Compound Postgres Sql indexing on workstation identifiers, session timestamps, and activity logs",
      "Role-based access control (RBAC) ensuring only authorized administrative personnel can access live streams",
    ],
    lessonsLearned: [
      "Real-time media pipelines require strict separation of concerns between capture, encoding, and transport layers",
      "System resource profiling on client workstations is paramount when building enterprise monitoring software",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "WebSockets", "Socket.io", "TypeScript", "MongoDB", "RESTful APIs"],
    githubUrl: "https://github.com/MohitProg",
    liveUrl: "https://github.com/MohitProg",
    mockupType: "streaming",
  },
];

export const TECHNICAL_CAPABILITIES: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Component architecture, dynamic interfaces, state management, and responsive styling",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Redux Toolkit",
      "Zustand",
    ],
  },
  {
    category: "Backend",
    description: "Server architecture , API design, real-time event communication, and authentication",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "WebSockets",
      "Socket.io",
      "JWT Authentication",
      "RBAC",
      "Zod",
    ],
  },
  {
    category: "Databases & Caching",
    description: "Data modeling, schema validation, in-memory caching, indexing, and query optimization",
    skills: [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Query Optimization",
      "Indexing",
    ],
  },
  {
    category: "DevOps & Cloud",
    description: "Version control workflows, containerization, cloud hosting, and testing suites",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "AWS (S3, EC2 basics)",
      "Vercel",
      "Render",
      "Firebase",
      "Linux",
    ],
  },
  {
    category: "Languages & CS",
    description: "Core programming languages, object-oriented concepts, and database normalization",
    skills: [
      "JavaScript",
      "TypeScript",
      "Java",
      "Data Structures & Algorithms",
      "OOP",
      "Database Normalization",
    ],
  },
  {
    category: "DSA & Problem Solving",
    description: "Data structures, algorithmic analysis, complexity evaluation, and problem solving",
    skills: [
      "Data Structures & Algorithms",
      "Problem Solving",
      "Complexity Analysis (Time & Space)",
    ],
  },
];

export const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  {
    id: "optimize-innovation-dev",
    role: "Assistant Software Developer",
    company: "Optimize Innovation",
    location: "Delhi, India",
    period: "Sep 2025 — Present",
    type: "Full-Time",
    current: true,
    responsibilities: [
      "Built a low-latency Live Streaming module for real-time streaming from multiple workstation displays at once inside an enterprise Employee Management platform.",
      "Engineered an independent Multi-Screen Video Recording pipeline to capture, encode and securely store multi-monitor activity without degrading system performance.",
      "Built real-time WebSocket and REST APIs for bi-directional data synchronization and live connections.",
      "Collaborated on backend architecture, PostgreSQL indexing, and secure data pipelines for enterprise monitoring.",
    ],
    techUsed: [
      "React.js",
      "Node.js",
      "Express.js",
      "WebSockets",
      "Socket.io",
      "TypeScript",
      "PostgreSQL",
      "RESTful APIs",
    ],
  },
  {
    id: "optimize-innovation-intern",
    role: "Assistant Software Developer Intern",
    company: "Optimize Innovation",
    location: "Delhi, India",
    period: "Apr 2025 — Sep 2025",
    type: "Internship",
    current: false,
    responsibilities: [
      "Developed reusable, high-performance UI components and backend REST endpoints for the Employee Management platform.",
      "Implemented client-side caching, optimistic state updates and error boundaries across administrative dashboard screens.",
      "Collaborated with senior engineers on code reviews, Git workflows and API specifications.",
    ],
    techUsed: [
      "React.js",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Tailwind CSS",
      "Git",
      "Zod",
    ],
  },
  {
    id: "idesign-market",
    role: "Frontend Developer Intern",
    company: "iDESIGN.market",
    location: "Gurugram, India",
    period: "Apr 2024 — Jul 2024",
    type: "Internship",
    current: false,
    responsibilities: [
      "Built responsive, interactive React.js interfaces that increased user session engagement by 25%.",
      "Integrated RESTful APIs with client-side caching, optimistic UI updates and role-based route guards.",
      "Contributed to a collaborative social platform with secure JWT-based authentication.",
    ],
    techUsed: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "REST APIs",
      "JWT",
      "Git",
    ],
  },
];

export const ENGINEERING_NOTES: NoteArticle[] = [
  {
    id: "understanding-backend-architecture",
    title: "Understanding Backend Architecture: From Request to Response",
    slug: "understanding-backend-architecture",
    date: "November 2026",
    readTime: "8 min read",
    description:
      "A practical exploration of how modern Node.js and Express backends handle network traffic, route middleware, process business logic, and interface with persistence layers.",
    category: "Architecture",
    summaryPoints: [
      "Separating HTTP transport layers from business service domain logic",
      "Middleware patterns for authentication, validation, and centralized error handling",
      "Connection pooling and database index utilization for predictable query execution",
      "Graceful shutdown routines and process signal management",
    ],
    sections: [
      {
        heading: "1. The Anatomy of an Incoming HTTP Request",
        content:
          "When an HTTP request reaches an Express server, it enters an onion-like pipeline of middleware. A common architectural anti-pattern in early full-stack projects is placing database queries, business calculations, and response formatting directly inside route handler functions. In contrast, clean backend architecture separates routes into three distinct tiers: the Controller (responsible strictly for HTTP parsing and response status codes), the Service Layer (containing business logic agnostic of HTTP), and the Data Access Layer (interacting with MongoDB or SQL).",
      },
      {
        heading: "2. Structuring Predictable Middleware Pipelines",
        content:
          "Middleware should execute in a deliberate, deterministic sequence: CORS headers and rate limiting first, followed by payload parsing, authentication verification (JWT validation), input schema validation (e.g. Zod), and finally the route handler itself. If any step fails, execution should pass to a centralized error-handling middleware rather than throwing unhandled exceptions.",
        codeSnippet: `// Standardizing the Express Controller-Service Boundary
export const createPostHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Validated payload from middleware
    const postData = req.body;
    const authorId = req.user.id;

    // 2. Delegate to business service layer
    const newPost = await PostService.createPost({ ...postData, authorId });

    // 3. Return consistent response format
    return res.status(201).json({ success: true, data: newPost });
  } catch (error) {
    next(error); // Forward to global error handler
  }
};`,
      },
      {
        heading: "3. Database Efficiency & Indexing",
        content:
          "Even the cleanest backend architecture degrades if database queries perform full collection scans. Designing indexes to match the exact filter and sort patterns of frequent endpoints is one of the highest-leverage optimizations a developer can make. For example, compound indexes on { categoryId: 1, createdAt: -1 } allow queries filtering by category while sorting chronologically to execute in under 5ms.",
      },
      {
        heading: "4. Key Takeaways for Practical Projects",
        content:
          "Always design your backend with the assumption that your API will outlive the current frontend UI. Keeping business logic independent of the Express request/response objects makes testing straightforward and allows logic to be reused across web sockets, cron workers, or CLI tools.",
      },
    ],
  },
  {
    id: "learning-docker-through-practical-projects",
    title: "Learning Docker Through Practical Projects",
    slug: "learning-docker-through-practical-projects",
    date: "October 2026",
    readTime: "6 min read",
    description:
      "Demystifying containers by containerizing a real full-stack MERN application with multi-stage builds, persistent volumes, and docker-compose orchestration.",
    category: "DevOps & Tools",
    summaryPoints: [
      "Why 'it works on my machine' happens and how container isolation solves it",
      "Writing lean multi-stage Dockerfiles that keep production image sizes small",
      "Using docker-compose to orchestrate frontend, backend, and MongoDB simultaneously",
      "Handling persistent volumes so database data survives container restarts",
    ],
    sections: [
      {
        heading: "1. Moving Beyond Container Terminology",
        content:
          "When first learning Docker, the documentation can feel abstract with concepts like images, layers, daemon sockets, and bridge networks. The most effective way to understand Docker is by treating it as a deterministic recipe for your application's operating environment: defining the exact Node.js runtime, system libraries, source code, and network ports required to run your code identically on any machine.",
      },
      {
        heading: "2. The Magic of Multi-Stage Builds",
        content:
          "In modern frontend and TypeScript backends, build tooling (TypeScript compiler, bundlers, source maps) produces heavy node_modules folders often exceeding 800MB. Multi-stage builds allow you to compile your application in a temporary 'builder' stage, and then copy only the compiled JavaScript and production dependencies into a clean Alpine Linux runtime image.",
        codeSnippet: `# Production Multi-Stage Dockerfile for Node/TypeScript
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Final Lean Runtime Stage
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 5000
CMD ["node", "dist/server.js"]`,
      },
      {
        heading: "3. Local Development with docker-compose",
        content:
          "Rather than running separate terminal windows for MongoDB, the Express backend, and the React frontend, docker-compose links all three containers into a unified virtual network with volume mounts that support live code hot-reloading.",
      },
      {
        heading: "4. Practical Takeaway",
        content:
          "Understanding containerization fundamentally changes how you design application configuration: credentials belong in environment variables, file uploads belong in cloud object storage (or mounted volumes), and processes must handle SIGTERM signals cleanly.",
      },
    ],
  },
  {
    id: "websockets-vs-http-polling",
    title: "WebSockets vs HTTP Polling: Event Architecture in Real-Time Applications",
    slug: "websockets-vs-http-polling",
    date: "September 2026",
    readTime: "7 min read",
    description:
      "A deep dive into why real-time communication requires moving beyond traditional HTTP request cycles to persistent TCP sockets, room namespaces, and heartbeat sync.",
    category: "Real-Time Systems",
    summaryPoints: [
      "The overhead of HTTP handshakes versus continuous bi-directional TCP frames",
      "Socket.IO connection lifecycle: handshake, upgrade, room subscription, heartbeat",
      "Handling edge cases: reconnect backoff, message ordering, and duplicate drops",
      "Optimistic client-side rendering for zero perceived latency",
    ],
    sections: [
      {
        heading: "1. The Inherent Cost of Short & Long Polling",
        content:
          "HTTP is a request-response protocol designed for client-initiated data exchange. In short polling, the browser queries the server every few seconds, generating enormous overhead from repetitive TCP handshakes, TLS negotiation, and HTTP headers even when no new data exists. WebSockets solve this by upgrading a single HTTP connection to a persistent, full-duplex TCP stream over port 80/443.",
      },
      {
        heading: "2. Structuring Room Namespaces",
        content:
          "In applications like multi-screen streaming or real-time chats, broadcasting every event to all connected sockets quickly saturates server CPU and bandwidth. Segmenting connections into rooms allows targeted dispatching where events only reach participants actively joined in that workspace or channel.",
        codeSnippet: `// Server-Side Event Dispatching with Room Partitioning
io.on('connection', (socket) => {
  socket.on('join_workspace', (workspaceId) => {
    socket.join(workspaceId);
    socket.to(workspaceId).emit('user_presence', {
      userId: socket.data.userId,
      status: 'active',
      timestamp: Date.now()
    });
  });

  socket.on('screen_stream_frame', ({ workspaceId, frameData }) => {
    // Broadcast low-latency frame strictly to subscribers
    socket.to(workspaceId).emit('stream_frame_received', frameData);
  });
});`,
      },
      {
        heading: "3. Disconnection & State Resumption",
        content:
          "The most critical test of any real-time system is how it behaves when the network fails. A resilient implementation combines exponential backoff reconnection on the client with a server-side message buffer that replays any missed events upon socket re-establishment.",
      },
      {
        heading: "4. Architectural Summary",
        content:
          "WebSockets are not a replacement for REST APIs; they are a complementary tool. Use REST for CRUD operations, authentication, and static resource fetching; use WebSockets for live state synchronization, presence awareness, and bi-directional notifications.",
      },
    ],
  },
  {
    id: "data-structures-in-web-development",
    title: "Why Data Structures Matter in Real-World Web Development",
    slug: "data-structures-in-web-development",
    date: "August 2026",
    readTime: "5 min read",
    description:
      "Practical examples demonstrating how choosing the right data structure directly prevents UI freezes, memory leaks, and sluggish search queries in production apps.",
    category: "Computer Science",
    summaryPoints: [
      "Transforming O(n²) array lookups into O(1) hash map dictionaries",
      "Tree traversal algorithms in the virtual DOM and hierarchical UI components",
      "Queue data structures for asynchronous background job processing",
      "My personal daily practice routine in Java and TypeScript",
    ],
    sections: [
      {
        heading: "1. Beyond Academic Exercises",
        content:
          "Many developers view Data Structures and Algorithms merely as interview gates. In production engineering, however, poor algorithmic choices manifest as sluggish interfaces, unresponsive dropdowns, and slow backend response times. Understanding time and space complexity empowers engineers to write code that scales naturally.",
      },
      {
        heading: "2. The Classic Hash Map vs Nested Array Lookup",
        content:
          "Consider an administrative dashboard correlating 5,000 order records with 1,000 customer profiles. Using array.find inside an array.map results in 5,000,000 operation cycles (O(n × m)). By first indexing the customer array into an ES6 Map (O(m)), lookups execute in O(1) time, reducing total execution to 6,000 operations.",
        codeSnippet: `// Slow: O(users * orders) ~ 5,000,000 cycles
const slowUserOrders = users.map(user => ({
  ...user,
  orders: orders.filter(order => order.userId === user.id)
}));

// Fast: O(orders) indexing + O(users) lookup = O(users + orders)
const orderMap = new Map();
orders.forEach(order => {
  const list = orderMap.get(order.userId) || [];
  list.push(order);
  orderMap.set(order.userId, list);
});

const optimizedUserOrders = users.map(user => ({
  ...user,
  orders: orderMap.get(user.id) || []
}));`,
      },
      {
        heading: "3. Trees in the Browser",
        content:
          "Every web developer works with tree data structures daily: the HTML DOM is an n-ary tree, the React component hierarchy is a tree, and routing systems evaluate hierarchical paths. Understanding tree traversal (depth-first vs breadth-first search) helps developers reason clearly about how React reconciles virtual trees and why unique keys are critical during list updates.",
      },
      {
        heading: "4. My Personal Practice Routine",
        content:
          "My current learning focus is solving practical problems daily in Java and JavaScript, analyzing time/space trade-offs, and applying clean coding principles to every algorithmic solution.",
      },
    ],
  },
];

// Compatibility exports for legacy views & resume pages
export const EMPLOYMENT_RECORDS = EXPERIENCE_RECORDS;
export const PROJECT_CASE_FILES = FEATURED_PROJECTS;
export const EDUCATION_RECORDS = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University, Delhi",
    year: "2026",
    period: "Graduation 2026",
    status: "Graduation 2026",
    score: "Active Pursuit",
    location: "Delhi, India",
    description: "Coursework in Data Structures & Algorithms, OOP with Java, and Database Systems.",
    highlights: ["Data Structures & Algorithms", "DBMS", "Computer Networks"],
  },
  {
    degree: "Full Stack Web Development Certification",
    institution: "6-Month Certification Course",
    year: "2024",
    period: "Completed",
    status: "Certified",
    score: "Certified",
    location: "Practical Lab",
    description: "Hands-on curriculum in MERN stack development, Node.js internals, and REST APIs.",
    highlights: ["React.js", "Node.js & Express", "MongoDB"],
  },
  {
    degree: "DSA Certification",
    institution: "Apna College",
    year: "2024",
    period: "Running",
    status: "Running",
    score: "Running",
    location: "Online",
    description: "Comprehensive training in Data Structures & Algorithms and algorithmic problem solving.",
    highlights: ["Data Structures & Algorithms", "Problem Solving", "Complexity Analysis"],
  },
];
export const TECH_SKILLS_CATEGORIES: any[] = TECHNICAL_CAPABILITIES.map((group, idx) => ({
  name: group.category,
  category: group.category,
  code: `CAT_0${idx + 1}`,
  iconName: "Layers",
  description: group.description,
  skills: group.skills.map((s) => ({
    name: s,
    highlight: true,
    categoryTag: group.category,
  })),
}));

export const SKILL_INVENTORY = TECH_SKILLS_CATEGORIES;

export const DEVELOPER_JOURNEY = [
  {
    id: "journey-1",
    year: "2024",
    timeline: "Apr 2024 — Jul 2024",
    code: "FRONTEND_INTERN",
    title: "Frontend Developer Intern · iDESIGN.market",
    description: "Built responsive, interactive React.js interfaces that increased user session engagement by 25%. Integrated RESTful APIs with client-side caching.",
    keyFocus: "React.js, JavaScript (ES6+), Tailwind CSS, REST APIs, JWT",
    iconName: "Code2",
    statusBadge: "Completed",
    skillsAcquired: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "journey-2",
    year: "2025",
    timeline: "Apr 2025 — Sep 2025",
    code: "DEV_INTERN",
    title: "Assistant Software Developer Intern · Optimize Innovation",
    description: "Developed reusable UI components and backend REST endpoints for the Employee Management platform with client-side caching and optimistic updates.",
    keyFocus: "MERN Stack, REST APIs, Tailwind CSS, Zod",
    iconName: "Layers",
    statusBadge: "Completed",
    skillsAcquired: ["Node.js", "Express.js", "React.js", "Zod", "Git"],
  },
  {
    id: "journey-3",
    year: "2025",
    timeline: "Sep 2025 — Present",
    code: "PRODUCTION",
    title: "Assistant Software Developer · Optimize Innovation",
    description: "Built low-latency Live Streaming module and Multi-Screen Video Recording pipeline for enterprise Employee Management platform.",
    keyFocus: "WebSockets, Socket.io, Multi-Screen Video Recording, Node.js, TypeScript",
    iconName: "Terminal",
    statusBadge: "Active Production",
    skillsAcquired: ["WebSockets", "Socket.io", "TypeScript", "Multi-Screen Streaming", "MongoDB"],
  },
];

export const DOSSIER_META = {
  classification: "ENGINEERING PROFILE",
  dossierId: "MS-ENG-2026",
  securityClearance: "LEVEL 3 DEV",
  version: "2.5.0",
  statusStamp: "ACTIVE / PRODUCTION",
  documentId: "DOC-MS-2026",
  revision: "REV 2.5",
  securityStamp: "VERIFIED",
  fileSeries: "SERIES 2026",
};

export const DOSSIER_STATS = {
  totalCases: "04",
  clearanceLevel: "LVL 3",
  activeSystems: "12",
  codeRepository: "VERIFIED",
};
