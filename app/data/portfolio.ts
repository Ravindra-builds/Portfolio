export interface ProjectData {
  id: string;
  title: string;
  badge: string;
  isFlagshipProduct?: boolean;
  isHackathonWinner?: boolean;
  tagline: string;
  shortLine: string;
  description: string;
  architecture: string;
  pipelineNodes: string[];
  tech: string[];
  live?: string;
  github: string;
  image?: string;
  accentColor: string;
}

export interface CertificateData {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  isWinner?: boolean;
  prize?: string;
  description: string;
  image: string;
  credentialUrl?: string;
  project?: {
    name: string;
    github: string;
    live?: string;
  };
}

export interface JourneyStageData {
  year: string;
  stageNumber: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface EssayData {
  id: string;
  title: string;
  summary: string;
  url: string;
  date: string;
  readTime: string;
  tag: string;
  spineColor: string;
  spineTextColor: string;
}

export const PORTFOLIO_EMAIL = "yadavravindra7292@gmail.com";

export const PORTFOLIO_PROJECTS: ProjectData[] = [
  {
    id: "skillfarm",
    title: "SkillFarm",
    badge: "Flagship • Live",
    isFlagshipProduct: true,
    tagline: "AI Engineering Workspace & Multi-Agent Mentorship System",
    shortLine: "6 AI mentors + Mem0 memory + roadmaps",
    description:
      "My first full-scale shipped product. SkillFarm is an AI workspace that helps software engineers turn concepts into real projects, featuring supervisor-led multi-agent mentoring, persistent semantic memory with Mem0, live web research, and PostgreSQL with Drizzle ORM.",
    architecture: "Multi-Agent Supervisor • Mem0 Vector Memory • PostgreSQL + Drizzle",
    pipelineNodes: ["User Goal", "Supervisor Router", "6 AI Mentors", "Mem0 Memory", "Postgres + Drizzle"],
    tech: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Auth.js",
      "Mem0 Memory",
      "Tavily API",
      "Google Gemini",
    ],
    live: "https://skillfarm.in",
    github: "https://github.com/Ravindra-builds/SkillFarm",
    image: "/Skillfarm-logo.png",
    accentColor: "#e89a3c",
  },
  {
    id: "p2shield",
    title: "P2Shield",
    badge: "1st Place • 52 Teams",
    isHackathonWinner: true,
    tagline: "Client-Side LLM Privacy Firewall & Encrypted Token Vault",
    shortLine: "NER PII masking + AES-256-GCM vault",
    description:
      "Led the development of P2Shield with Team TechKnights in a 24-hour hackathon, winning 1st place among 52 teams at Martinovation 2026 (₹20,000 prize). P2Shield screens prompts before they reach OpenAI or Gemini, detects PII/secrets via regex & NER, and masks them via an AES-256-GCM vault.",
    architecture: "Regex & NER Engine • AES-256-GCM Vault • Bidirectional Unmasking",
    pipelineNodes: ["Raw Prompt", "Regex + NER Scan", "Synthetic Surrogate", "AES-256-GCM Vault", "Safe LLM Output"],
    tech: [
      "TypeScript",
      "Node.js",
      "Next.js 16",
      "Gemini API",
      "OpenAI",
      "AES-256-GCM",
    ],
    live: "https://p2shield-theta.vercel.app/",
    github: "https://github.com/Ravindra-builds/P2Shield",
    accentColor: "#34d399",
  },
  {
    id: "chaibooklm",
    title: "ChaiBookLM",
    badge: "Vector RAG",
    tagline: "Google NotebookLM-Inspired Knowledge Base & Research Assistant",
    shortLine: "PDF/web RAG + Qdrant HNSW + R2",
    description:
      "A full-stack contextual research assistant. Ingests PDFs, markdown files, and technical documentation, performs overlapping semantic chunking, and stores high-dimensional embeddings in Qdrant Vector Database for hybrid HNSW retrieval with Cloudflare R2 object storage.",
    architecture: "Semantic Chunking • Qdrant HNSW Retrieval • Cloudflare R2",
    pipelineNodes: ["PDF / Web Source", "Semantic Chunker", "R2 Object Store", "Qdrant HNSW", "Cited Response"],
    tech: [
      "Next.js 16",
      "Qdrant Vector DB",
      "Prisma",
      "Neon Postgres",
      "Cloudflare R2",
      "Clerk",
    ],
    live: "https://chai-book-lm-orpin.vercel.app/",
    github: "https://github.com/Ravindra-builds/ChaiBookLM",
    accentColor: "#a78bfa",
  },
  {
    id: "chatmate",
    title: "ChatMate",
    badge: "Multi-LLM",
    tagline: "Multi-Model Chat Platform with SSE Streaming & Conversation Branching",
    shortLine: "SSE streaming + OpenAI/Gemini + branching",
    description:
      "A multi-model web platform built with Next.js 16 and React 19. Features real-time server-sent events (SSE) token streaming, dynamic routing between OpenAI and Gemini, tool calling, and a branching tree UI to fork conversations at any message.",
    architecture: "Vercel AI SDK • SSE Token Streaming • Conversation Tree DAG",
    pipelineNodes: ["User Message", "Multi-LLM Router", "Tool Execution", "SSE Token Stream", "Branching Tree UI"],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Vercel AI SDK",
      "OpenAI",
      "Gemini",
    ],
    live: "https://chat-mate-jade-one.vercel.app/",
    github: "https://github.com/Ravindra-builds/Chat-mate",
    accentColor: "#60a5fa",
  },
  {
    id: "convox",
    title: "ConvoX",
    badge: "Real-Time",
    tagline: "Distributed Real-Time Chat System with Redis Pub/Sub",
    shortLine: "Socket.IO + Redis Pub/Sub + Docker",
    description:
      "A full-duplex real-time messaging platform built with Socket.IO, Node.js, and React. Backed by Redis Pub/Sub for horizontal multi-server scaling, secure JWT authentication, and containerized deployment with Docker.",
    architecture: "Socket.IO Duplex • Redis Pub/Sub Fan-out • Docker Containers",
    pipelineNodes: ["Client Socket", "JWT Auth Guard", "Node Cluster", "Redis Pub/Sub", "MongoDB Persist"],
    tech: ["React.js", "Node.js", "Socket.io", "MongoDB", "Redis", "Docker"],
    live: "https://convox-60nt.onrender.com",
    github: "https://github.com/Ravindra-builds/ConvoX",
    image: "/ConvoX-image.png",
    accentColor: "#38bdf8",
  },
  {
    id: "mentor-os",
    title: "MentorOS",
    badge: "Tool Calling",
    tagline: "Dual-Persona Mentoring Platform with YouTube Tool Calling",
    shortLine: "Dual personas + YouTube tool calls",
    description:
      "An AI mentoring workspace with selectable mentor personas and autonomous YouTube query tool calling to fetch video tutorials and code citations. Includes Upstash Redis rate limiting.",
    architecture: "Persona Routing • YouTube Tool Calling • Upstash Rate Limiting",
    pipelineNodes: ["Persona Select", "Upstash Rate Guard", "LLM Orchestrator", "YouTube Tool API", "Drizzle + Postgres"],
    tech: ["Next.js", "PostgreSQL", "Drizzle ORM", "Clerk", "Redis", "OpenAI", "Gemini"],
    live: "https://persona-chaicode.onrender.com/",
    github: "https://github.com/Ravindra-builds/Persona-ChaiCode",
    accentColor: "#f59e0b",
  },
  {
    id: "rentique",
    title: "Rentique",
    badge: "Full-Stack",
    tagline: "End-to-End House & Property Rental Platform with Booking Lifecycle",
    shortLine: "Property rental & collision-free booking",
    description:
      "A complete full-stack house and property rental booking platform with dynamic listing catalog management, optimistic collision-free reservation booking, and Cloudinary media optimization.",
    architecture: "REST MVC API • Booking Conflict Guard • Cloudinary Pipeline",
    pipelineNodes: ["Property Search", "Express MVC API", "Date Lock Guard", "Cloudinary Media", "MongoDB Booking"],
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://rentique-6l5t.onrender.com/",
    github: "https://github.com/Ravindra-builds/Rentique",
    image: "/Rentique-image.png",
    accentColor: "#fb7185",
  },
];

export const PORTFOLIO_CERTIFICATES: CertificateData[] = [
  {
    id: "martinovation-2026",
    title: "1st Place Winner — Martinovation 2026",
    issuer: "Martinovation 24-Hour Hackathon",
    date: "October 2026",
    badge: "1st Place Winner",
    isWinner: true,
    prize: "₹20,000 Prize • 52 Teams",
    description:
      "Led the development of P2Shield as Team Lead with Team TechKnights, an LLM privacy firewall proxy designed to detect and redact sensitive credentials and PII before prompts reach external models.",
    image: "/Martinovation_certificate.JPG.jpeg",
    project: {
      name: "P2Shield",
      github: "https://github.com/Ravindra-builds/P2Shield",
      live: "https://p2shield-theta.vercel.app/",
    },
  },
  {
    id: "genai-chaicode-2026",
    title: "GenAI with JavaScript 2026",
    issuer: "ChaiCode",
    date: "September 2026",
    badge: "Specialized Certification",
    description:
      "Completed ChaiCode's intensive GenAI with JavaScript cohort covering LLM integration, tool calling, vector embeddings, RAG workflows, and prompt engineering in TypeScript & JavaScript.",
    image: "/GenAI-Cohort.png",
    credentialUrl: "https://courses.chaicode.com/learn/certificate/14169589-270594",
  },
  {
    id: "gtec-internship-2025",
    title: "Full Stack Web Development Internship",
    issuer: "G TEC Computer Education",
    date: "Nov – Dec 2025",
    badge: "Internship Certificate",
    description:
      "Completed a hands-on Full-Stack Web Development internship. Engineered and presented Rentique, a property rental platform demonstrating CRUD workflows, database design, and responsive UI.",
    image: "/FullStack-internship.jpeg",
    project: {
      name: "Rentique",
      github: "https://github.com/Ravindra-builds/Rentique",
      live: "https://rentique-6l5t.onrender.com/",
    },
  },
];

export const PORTFOLIO_JOURNEY: JourneyStageData[] = [
  {
    year: "2024",
    stageNumber: "Stage 01",
    badge: "Foundation",
    title: "Computer Science Foundations & First Principles",
    summary:
      "Started my BCA at DSPMU and built strong foundations in C, C++, memory models, OOP, operating systems, and networking.",
    highlights: [
      "C, C++, pointers, memory management, and algorithmic problem-solving",
      "Object-oriented programming and core data structures",
      "Operating systems, TCP/IP networking, and HTTP fundamentals",
    ],
  },
  {
    year: "2025",
    stageNumber: "Stage 02",
    badge: "Full-Stack Systems",
    title: "From Web Development to Building Complete Systems",
    summary:
      "Transitioned from static UI to real backend architecture, database modeling, caching, authentication, and WebSockets.",
    highlights: [
      "Full-Stack Web Development Internship at G TEC Computer Education",
      "Built ConvoX real-time chat with Socket.IO & Redis Pub/Sub",
      "Shipped Rentique rental platform with booking conflict guards",
    ],
  },
  {
    year: "2026",
    stageNumber: "Stage 03",
    badge: "Applied AI & Product",
    title: "Building AI Systems, Competing & Shipping Products",
    summary:
      "Focused on production Generative AI products—multi-agent routing, conversational memory, RAG pipelines, and LLM privacy.",
    highlights: [
      "Founded and shipped SkillFarm (skillfarm.in) with 6 AI mentors & Mem0 memory",
      "Led Team TechKnights to 1st place at Martinovation 2026 with P2Shield",
      "Built ChaiBookLM (Qdrant RAG) and ChatMate (SSE streaming & branching)",
    ],
  },
];

export const PORTFOLIO_ESSAYS: EssayData[] = [
  {
    id: "rag-fails",
    title: "Where RAG Fails: Understanding the Limitations",
    summary:
      "A practical look at why Retrieval-Augmented Generation breaks down in real applications—chunking pitfalls, retrieval blind spots, and what improves grounded answers.",
    url: "https://rvindra.hashnode.dev/rag-beginner-guide",
    date: "Jul 18, 2026",
    readTime: "8 min read",
    tag: "Vector RAG",
    spineColor: "from-amber-700 to-amber-900",
    spineTextColor: "text-amber-100",
  },
  {
    id: "context-window",
    title: "Context Window — Humans vs. LLMs",
    summary:
      "How working memory functions for large language models compared to human recall, and why context limits reshape prompt and agent architecture.",
    url: "https://rvindra.hashnode.dev/context-window-llm",
    date: "Jul 13, 2026",
    readTime: "4 min read",
    tag: "LLM Architecture",
    spineColor: "from-slate-700 to-slate-900",
    spineTextColor: "text-slate-100",
  },
  {
    id: "chatgpt-attention",
    title: "How ChatGPT Understands Your Questions",
    summary:
      "Tracing the path from raw text to response—tokenization, vector embeddings, and transformer attention explained clearly from first principles.",
    url: "https://rvindra.hashnode.dev/how-chatgpt-understands-your-questions",
    date: "Jul 1, 2026",
    readTime: "6 min read",
    tag: "Transformers",
    spineColor: "from-emerald-800 to-emerald-950",
    spineTextColor: "text-emerald-100",
  },
];

export const PORTFOLIO_SKILLS_3D = [
  {
    category: "AI & GenAI",
    items: [
      "OpenAI API",
      "Google Gemini",
      "AI Agents",
      "RAG Pipelines",
      "Mem0 Memory",
      "Multi-LLM Routing",
      "Tool Calling",
      "Embeddings",
      "Vercel AI SDK",
      "SSE Streaming",
      "ML Basics",
      "Prompt Evals",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "Three.js / WebGL",
      "Framer Motion",
      "HTML5 & CSS3",
      "Radix / Shadcn",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MVC Architecture",
      "WebSockets",
      "Socket.IO",
      "JWT Auth",
      "Rate Limiting",
    ],
  },
  {
    category: "Data & Cloud",
    items: [
      "PostgreSQL",
      "Drizzle ORM",
      "MongoDB",
      "Redis Pub/Sub",
      "Upstash",
      "MySQL",
      "Docker",
      "Cloudflare R2",
      "Vercel",
      "Git",
    ],
  },
  {
    category: "CS & Languages",
    items: [
      "System Design (HLD)",
      "Operating Systems",
      "Computer Networks",
      "DBMS & ACID",
      "OOP",
      "DSA",
      "JavaScript / TS",
      "Python",
      "C / C++",
      "Java",
      "SQL",
    ],
  },
];
