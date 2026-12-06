import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiCheckCircle,
  FiCpu,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiServer,
} from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type ProjectCategory = 'Flagship' | 'Full-Stack' | 'AI & CV';
type FilterTab = 'All' | ProjectCategory;

interface ProjectItem {
  id: string;
  tier: 1 | 2;
  title: string;
  badge: string;
  domain: string;
  statusTag: string;
  summary: string;
  highlights: string[];
  stack: string[];
  categories: ProjectCategory[];
  liveLink: string;
  githubLink: string;
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber';
  architecture: {
    frontend: string;
    backend: string;
    dataAndInfra: string;
  };
}

const projects: ProjectItem[] = [
  // Tier 1: Flagship 4 Systems
  {
    id: 'aksharodya-foundation',
    tier: 1,
    title: 'Aksharodya Foundation',
    badge: 'Civic & EdTech Platform',
    domain: 'aksharodyafoundation.vercel.app',
    statusTag: 'LIVE • EN / TE',
    summary:
      'Bilingual (English & Telugu) social-impact platform featuring interactive school registration geocoding maps, donor & multi-admin RBAC audit dashboards, date-aware event lifecycles, and MongoDB compound indexing.',
    highlights: [
      'EN/TE Auto-Sync',
      'Interactive School Maps',
      'Admin Audit & RBAC',
      'MongoDB Indexing',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    categories: ['Flagship', 'Full-Stack'],
    liveLink: 'https://aksharodyafoundation.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/aksharodyafoundation',
    accent: 'cyan',
    architecture: {
      frontend:
        'Bilingual React + TypeScript SPA with synchronized English/Telugu state, interactive school geocoding maps, and date-aware event cards.',
      backend:
        'Node.js + Express REST services with multi-admin RBAC enforcement, donor verification flows, and structured audit trail logging.',
      dataAndInfra:
        'MongoDB collections tuned with compound indexes for rapid regional school & event lookups; deployed on Vercel.',
    },
  },
  {
    id: 'sri-balaji-pumps',
    tier: 1,
    title: 'Sri Balaji Pumps & Motors',
    badge: '3D Industrial Platform • v2.0.0-3d-prod',
    domain: 'sribalajipumps.vercel.app',
    statusTag: 'v2.0.0-3d-prod',
    summary:
      'Production 3D architectural web platform for an engineering & submersible motor enterprise (est. 1995), featuring interactive 3D product stages, motor cutaway views, borewell depth simulator, pump HP calculator, and admin workshop controls.',
    highlights: [
      '3D Spatial Stages',
      'Borewell Depth Simulator',
      'Pump HP Calculator',
      'Workshop Admin Controls',
    ],
    stack: ['React', 'TypeScript', '3D Spatial UI', 'Tailwind CSS', 'Go / REST API'],
    categories: ['Flagship', 'Full-Stack'],
    liveLink: 'https://sribalajipumps.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/sri-balaji-pumps-motors',
    accent: 'indigo',
    architecture: {
      frontend:
        'Interactive React + TypeScript 3D product stage with motor cutaway views, real-time borewell depth simulator, and pump HP sizing calculator.',
      backend:
        'Go / REST API endpoints powering catalog specifications, dealer inquiry routing, and workshop admin inventory controls.',
      dataAndInfra:
        'Edge-cached static assets with modular 3D spatial components tuned for 60fps desktop and mobile interaction.',
    },
  },
  {
    id: 'ai-business-strategy-copilot',
    tier: 1,
    title: 'AI Business Strategy Copilot',
    badge: '🏆 Top 5 Finalist — Venture Capital Hackathon',
    domain: 'ai-business-strategy-copilot.vercel.app',
    statusTag: 'TOP 5 FINALIST',
    summary:
      '9-module AI startup validation journey chaining sequential context from idea interview to pitch readiness, engineered with a dual-LLM failover pipeline (Gemini primary + Groq Llama 3.3 70B fallback), live Tavily intelligence, and strict multi-tenant workspace isolation.',
    highlights: [
      '9-Stage Context Pipeline',
      'Dual-LLM Failover',
      'Tavily Live Intel',
      'Multi-Tenant Isolation',
    ],
    stack: ['React 19', 'TypeScript', 'FastAPI', 'MongoDB', 'Gemini', 'Groq'],
    categories: ['Flagship', 'AI & CV', 'Full-Stack'],
    liveLink: 'https://ai-business-strategy-copilot.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/AI-Business-Strategy-Copilot',
    accent: 'emerald',
    architecture: {
      frontend:
        'React 19 + TypeScript guided 9-module startup workspace chaining sequential context across interview, market sizing, and pitch synthesis.',
      backend:
        'FastAPI orchestration layer implementing automatic Gemini-to-Groq (Llama 3.3 70B) failover and live Tavily web intelligence retrieval.',
      dataAndInfra:
        'MongoDB multi-tenant workspace isolation scoping artifacts, prompt context, and venture reports strictly per tenant.',
    },
  },
  {
    id: 'deccan-space-works',
    tier: 1,
    title: 'Deccan Space Works',
    badge: 'Architectural Product & Admin Portal',
    domain: 'deccanspaceworks.vercel.app',
    statusTag: 'NEXT.JS 14 • PORTAL',
    summary:
      'High-contrast architectural dark-mode product platform and administrative management portal (/admin/login & /admin/dashboard) built for Deccan Space Works Invisible Grills in Hyderabad.',
    highlights: [
      'Next.js 14 App Router',
      'Architectural Dark UI',
      'Admin Portal & Auth',
      'Framer Motion',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    categories: ['Flagship', 'Full-Stack'],
    liveLink: 'https://deccanspaceworks.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/deccan-space-works',
    accent: 'amber',
    architecture: {
      frontend:
        'Next.js 14 App Router storefront with architectural dark surfaces, Framer Motion transitions, and quote capture workflows.',
      backend:
        'Protected /admin/login and /admin/dashboard routes managing project inquiries, product specifications, and status updates.',
      dataAndInfra:
        'Type-safe full-stack Next.js deployment on Vercel with responsive image optimization and mobile-first layout.',
    },
  },

  // Tier 2: Engineering, AI & Full-Stack Grid
  {
    id: 'eventra',
    tier: 2,
    title: 'Eventra',
    badge: '🥈 Top 2 — Campus Hackathon',
    domain: 'eventra-iota-mocha.vercel.app',
    statusTag: 'TOP 2 HACKATHON',
    summary:
      'End-to-end campus event discovery & ticketing system with JWT + Google OAuth RBAC (students, coordinators, admins), Razorpay payments, real-time QR anti-duplicate check-in validation, and admin analytics.',
    highlights: [
      'JWT + Google OAuth RBAC',
      'Razorpay Checkout',
      'Anti-Duplicate QR Check-In',
      'Coordinator Analytics',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'MongoDB', 'Razorpay'],
    categories: ['Full-Stack'],
    liveLink: 'https://eventra-iota-mocha.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/campus-connect-hub',
    accent: 'indigo',
    architecture: {
      frontend:
        'React + TypeScript portal supporting student discovery, ticket wallets, live QR scanner, and admin analytics charts.',
      backend:
        'FastAPI REST backend handling JWT + Google OAuth role guards, Razorpay signature verification, and atomic QR check-in validation.',
      dataAndInfra:
        'MongoDB persistence ensuring idempotent ticket issuance and duplicate-scan prevention under concurrent gate traffic.',
    },
  },
  {
    id: 'nexvigil',
    tier: 2,
    title: 'Nexvigil',
    badge: 'Computer Vision Surveillance',
    domain: 'nexvigil.vercel.app',
    statusTag: 'YOLOV8 + OPENCV',
    summary:
      'Real-time CCTV AI surveillance system integrating YOLOv8 + OpenCV object/incident detection with rule-based alerts, a FastAPI + MongoDB backend, and a live React alert monitoring dashboard.',
    highlights: [
      'YOLOv8 + OpenCV Pipeline',
      'Rule-Based Alert Engine',
      'Live Monitoring Feed',
      'FastAPI Event Ingestion',
    ],
    stack: ['React', 'FastAPI', 'MongoDB', 'YOLOv8', 'OpenCV'],
    categories: ['AI & CV', 'Full-Stack'],
    liveLink: 'https://nexvigil.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/Nexvigil',
    accent: 'emerald',
    architecture: {
      frontend:
        'React real-time incident dashboard displaying camera feeds, bounding-box detections, severity tags, and alert timelines.',
      backend:
        'FastAPI inference service executing YOLOv8 + OpenCV frame analysis and triggering rule-based anomaly alerts.',
      dataAndInfra:
        'MongoDB incident logs indexed by camera zone and timestamp for rapid security review.',
    },
  },
  {
    id: 'agrigrow',
    tier: 2,
    title: 'AgriGrow',
    badge: 'AgriTech E-Commerce',
    domain: 'agri-grow-frontend.vercel.app',
    statusTag: 'BILINGUAL COMMERCE',
    summary:
      'Bilingual agricultural e-commerce platform for fertilizers, seeds, and farming tools featuring multi-category search, dark mode, and persistent cart/wishlist workflows.',
    highlights: [
      'Bilingual Catalog UX',
      'Multi-Category Search',
      'Persistent Cart & Wishlist',
      'Dark Mode Support',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    categories: ['Full-Stack'],
    liveLink: 'https://agri-grow-frontend.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/AgriGrow_frontend',
    accent: 'cyan',
    architecture: {
      frontend:
        'React + TypeScript storefront with instant category filtering, bilingual product metadata, and persistent local state.',
      backend:
        'Modular catalog & cart state layer designed for clean integration with inventory and order fulfillment APIs.',
      dataAndInfra:
        'Tailwind CSS responsive grid calibrated for low-bandwidth rural mobile devices and desktop browsers.',
    },
  },
  {
    id: 'clinixai',
    tier: 2,
    title: 'CliniXAI',
    badge: 'AI Healthcare Diagnostics',
    domain: 'clini-xai.vercel.app',
    statusTag: 'RESNET50 + GRAD-CAM',
    summary:
      'Full-stack AI medical imaging & clinical decision support platform featuring ResNet50 modality inference with Grad-CAM visual explainability, FastAPI + MongoDB backend, and role-based clinical dashboards.',
    highlights: [
      'ResNet50 Modality Inference',
      'Grad-CAM Heatmaps',
      'Role-Based Clinical Views',
      'FastAPI + MongoDB',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'MongoDB', 'ResNet50'],
    categories: ['AI & CV', 'Full-Stack'],
    liveLink: 'https://clini-xai.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/CliniXAI',
    accent: 'cyan',
    architecture: {
      frontend:
        'React + TypeScript clinical review workspace rendering side-by-side diagnostic scans and Grad-CAM saliency overlays.',
      backend:
        'FastAPI inference API running ResNet50 classification and generating Grad-CAM explainability maps per uploaded scan.',
      dataAndInfra:
        'MongoDB case records scoped by clinician roles with structured audit history.',
    },
  },
  {
    id: 'startupiq',
    tier: 2,
    title: 'StartupIQ',
    badge: 'AI Venture Analytics',
    domain: 'startup-iq-plum.vercel.app',
    statusTag: 'AI VENTURE SCORING',
    summary:
      'Intelligent startup evaluation and market analytics workspace delivering structured traction scoring, competitive benchmarking, and actionable growth insights.',
    highlights: [
      'Traction Scoring Engine',
      'Competitive Benchmarking',
      'Structured Growth Insights',
      'Interactive Workspace',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'AI Analytics'],
    categories: ['AI & CV'],
    liveLink: 'https://startup-iq-plum.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/StartupIQ',
    accent: 'indigo',
    architecture: {
      frontend:
        'React + TypeScript analytical workspace presenting multi-dimensional venture scorecards and side-by-side idea comparisons.',
      backend:
        'AI evaluation pipeline synthesizing structured market feasibility signals and competitive positioning recommendations.',
      dataAndInfra:
        'Deployed on Vercel with fast client-side state transitions and responsive comparison views.',
    },
  },
  {
    id: 'prolearn',
    tier: 2,
    title: 'ProLearn',
    badge: 'EdTech Learning Platform',
    domain: 'pro-learn-gold.vercel.app',
    statusTag: 'MERN STACK',
    summary:
      'Full-stack course discovery and structured learning platform backed by a cloud-deployed REST API and responsive student progress interface.',
    highlights: [
      'Course Discovery Engine',
      'Instructor & Student Flows',
      'Cloud REST API',
      'Responsive Progress UI',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Full-Stack'],
    liveLink: 'https://pro-learn-gold.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/ProLearn',
    accent: 'amber',
    architecture: {
      frontend:
        'React learning portal with structured curriculum views, live/recorded module tracking, and responsive course cards.',
      backend:
        'Node.js + Express REST API handling authentication, enrollment, and instructor course CRUD endpoints.',
      dataAndInfra:
        'MongoDB document schemas modeling users, courses, modules, and completion progress.',
    },
  },
  {
    id: 'feedbackpulse',
    tier: 2,
    title: 'FeedbackPulse',
    badge: 'AI Sentiment & Insights',
    domain: 'feedbackpulse-bice.vercel.app',
    statusTag: 'NLP SENTIMENT',
    summary:
      'Automated customer feedback aggregation and AI sentiment intelligence dashboard transforming raw user responses into prioritized product insights.',
    highlights: [
      'Sentiment Classification',
      'Priority Theme Clustering',
      'Interactive Trend Charts',
      'Instant Insight Triage',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'NLP Insights'],
    categories: ['AI & CV'],
    liveLink: 'https://feedbackpulse-bice.vercel.app',
    githubLink: 'https://github.com/Vamshikrishna0372/pulse-ai-insights',
    accent: 'emerald',
    architecture: {
      frontend:
        'React + TypeScript insight dashboard grouping customer feedback by sentiment polarity, urgency, and product area.',
      backend:
        'NLP aggregation pipeline scoring raw feedback streams and extracting prioritized action themes.',
      dataAndInfra:
        'Cloud-hosted frontend on Vercel designed for real-time product feedback triage.',
    },
  },
];

const accentMap: Record<
  ProjectItem['accent'],
  {
    line: string;
    badge: string;
    glow: string;
    dot: string;
  }
> = {
  cyan: {
    line: 'from-sky-400 via-cyan-400 to-indigo-400',
    badge: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
    glow: 'from-sky-400/15 via-transparent to-indigo-500/10',
    dot: 'bg-sky-400',
  },
  indigo: {
    line: 'from-indigo-400 via-violet-400 to-sky-400',
    badge: 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
    glow: 'from-indigo-400/15 via-transparent to-sky-400/10',
    dot: 'bg-indigo-400',
  },
  emerald: {
    line: 'from-emerald-400 via-teal-400 to-sky-400',
    badge: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
    glow: 'from-emerald-400/15 via-transparent to-sky-400/10',
    dot: 'bg-emerald-400',
  },
  amber: {
    line: 'from-amber-400 via-orange-400 to-sky-400',
    badge: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
    glow: 'from-amber-400/15 via-transparent to-indigo-400/10',
    dot: 'bg-amber-400',
  },
};

const filterOptions: FilterTab[] = ['All', 'Flagship', 'Full-Stack', 'AI & CV'];

const BlueprintHeader = ({ project }: { project: ProjectItem }) => {
  const palette = accentMap[project.accent];
  return (
    <div className="relative mb-5 rounded-xl border border-white/10 bg-[#060913]/90 overflow-hidden">
      <div className={`h-0.5 w-full bg-gradient-to-r ${palette.line}`} />
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
          <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
          <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
          <span className="ml-1.5 font-mono text-[11px] text-slate-400 truncate">
            {project.domain}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 shrink-0">
          <span className={`w-1.5 h-1.5 rounded-full ${palette.dot}`} />
          {project.statusTag}
        </span>
      </div>

      {/* Abstract Architectural Schematic */}
      <div className="relative h-24 px-4 py-3 flex items-center justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br ${palette.glow} opacity-80`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:14px_14px]"
        />
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg border border-white/15 bg-[#0B1120]/90 flex items-center justify-center text-sky-300">
            <FiLayers className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Tier 01 • Flagship System
            </div>
            <div className="font-mono text-xs text-slate-200 font-medium">
              {project.stack.slice(0, 3).join(' · ')}
            </div>
          </div>
        </div>

        {/* Specular Architectural Nodes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 96 48"
          className="relative z-10 w-20 h-10 text-sky-300/60 shrink-0"
          fill="none"
        >
          <path
            d="M8 36 L34 16 L62 28 L88 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="8" cy="36" r="3" fill="currentColor" />
          <circle cx="34" cy="16" r="3" fill="currentColor" />
          <circle cx="62" cy="28" r="3" fill="currentColor" />
          <circle cx="88" cy="10" r="3.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const getCategoryCount = (tab: FilterTab) =>
    tab === 'All'
      ? projects.length
      : projects.filter((p) => p.categories.includes(tab)).length;

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  const tier1Projects = filteredProjects.filter((p) => p.tier === 1);
  const tier2Projects = filteredProjects.filter((p) => p.tier === 2);

  return (
    <section id="projects" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      {/* Subtle Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-16 w-80 h-80 rounded-full bg-sky-400/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -right-16 w-80 h-80 rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Heading */}
        <SpatialReveal className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-4">
            Flagship Systems &amp;{' '}
            <span className="text-sky-300">
              Engineering Builds
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
            Production full-stack platforms, multi-tenant AI architectures, and real-time computer
            vision applications deployed end-to-end.
          </p>
        </SpatialReveal>

        {/* Interactive Filter Bar */}
        <div className="relative z-20 mb-10">
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 snap-x"
          >
            {filterOptions.map((tab) => {
              const isActive = activeFilter === tab;
              const count = getCategoryCount(tab);
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl whitespace-nowrap snap-start text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'text-slate-50'
                      : 'text-slate-400 hover:text-slate-200 glass-panel border border-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-400/20 to-indigo-500/20 border border-sky-400/40 shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                    />
                  )}
                  <span className="relative z-10">
                    {tab} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: Flagship 3D Bento Grid */}
        {tier1Projects.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-sky-300/90">
                Tier 1 • Flagship Platforms
              </h3>
              <span className="font-mono text-xs text-slate-400">
                {tier1Projects.length} featured
              </span>
            </div>

            <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {tier1Projects.map((project) => {
                  const palette = accentMap[project.accent];
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <TiltCard className="glass-panel-elevated rounded-2xl p-6 flex flex-col justify-between group border border-white/10">
                        <div>
                          <BlueprintHeader project={project} />

                          <div className="mb-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-[11px] font-medium ${palette.badge}`}
                            >
                              {project.badge}
                            </span>
                          </div>

                          <h4 className="text-xl sm:text-2xl font-bold text-slate-50 tracking-tight mb-2.5 group-hover:text-sky-300 transition-colors">
                            {project.title}
                          </h4>

                          <p className="text-sm text-slate-300/90 leading-relaxed mb-5">
                            {project.summary}
                          </p>

                          {/* Highlights */}
                          <div className="grid grid-cols-2 gap-2 mb-5">
                            {project.highlights.map((item) => (
                              <div
                                key={item}
                                className="flex items-center gap-1.5 text-xs text-slate-300 bg-white/[0.03] border border-white/[0.06] rounded-lg px-2.5 py-1.5"
                              >
                                <FiCheckCircle className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                                <span className="truncate">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          {/* Stack */}
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Actions */}
                          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-sky-400/15 border border-sky-400/35 text-sky-200 text-xs sm:text-sm font-semibold hover:bg-sky-400/25 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                            >
                              <FiCpu className="w-4 h-4 shrink-0" />
                              <span>Inspect Architecture</span>
                            </button>

                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 rounded-xl glass-panel border border-white/10 text-slate-200 text-xs sm:text-sm font-medium hover:border-sky-400/40 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                            >
                              <FiExternalLink className="w-4 h-4 shrink-0" />
                              <span>Live</span>
                            </a>

                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 rounded-xl glass-panel border border-white/10 text-slate-300 text-xs sm:text-sm font-medium hover:border-white/25 hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                            >
                              <FiGithub className="w-4 h-4 shrink-0" />
                              <span>Code</span>
                            </a>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* Tier 2: Engineering, AI & Full-Stack Grid */}
        {tier2Projects.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-300">
                Tier 2 • Engineering, AI &amp; Full-Stack Systems
              </h3>
              <span className="font-mono text-xs text-slate-400">
                {tier2Projects.length} builds
              </span>
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {tier2Projects.map((project) => {
                  const palette = accentMap[project.accent];
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 16, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <TiltCard className="glass-panel rounded-2xl p-5 flex flex-col justify-between group border border-white/10">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-[11px] font-medium ${palette.badge}`}
                            >
                              {project.badge}
                            </span>
                          </div>

                          <h4 className="text-lg sm:text-xl font-bold text-slate-50 tracking-tight mb-2 group-hover:text-sky-300 transition-colors">
                            {project.title}
                          </h4>

                          <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-4">
                            {project.summary}
                          </p>
                        </div>

                        <div>
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-white/10 bg-white/[0.04] text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-white/[0.05] border border-white/15 text-slate-100 text-xs font-semibold hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 flex-1"
                            >
                              <FiServer className="w-3.5 h-3.5 shrink-0" />
                              <span>Architecture</span>
                            </button>

                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl glass-panel border border-white/10 text-sky-300 hover:border-sky-400/40 hover:bg-sky-400/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                            >
                              <FiExternalLink className="w-4 h-4" />
                            </a>

                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl glass-panel border border-white/10 text-slate-300 hover:border-white/25 hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                            >
                              <FiGithub className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* GitHub Footer CTA */}
        <SpatialReveal delay={0.12} className="text-center mt-12">
          <a
            href="https://github.com/Vamshikrishna0372"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl glass-panel border border-white/15 text-slate-100 text-sm font-semibold hover:border-sky-400/40 hover:bg-white/[0.06] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <FiGithub className="w-4 h-4 text-sky-300" />
            <span>Explore Full Repository Archive on GitHub</span>
          </a>
        </SpatialReveal>
      </div>

      {/* Project Architecture Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="glass-panel-elevated border border-white/15 text-slate-100 max-w-2xl w-[calc(100%-1.5rem)] max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 [&>button]:min-w-[44px] [&>button]:min-h-[44px] [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:rounded-xl">
          {selectedProject && (
            <>
              <DialogHeader className="text-left space-y-3 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-[11px] font-medium ${accentMap[selectedProject.accent].badge}`}
                  >
                    {selectedProject.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {selectedProject.domain}
                  </span>
                </div>
                <DialogTitle className="text-2xl font-bold text-slate-50 tracking-tight">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 mt-2">
                {/* System Breakdown */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-sky-300">
                    System Architecture Breakdown
                  </h4>
                  <div className="grid gap-3">
                    <div className="rounded-xl border border-white/10 bg-[#060913]/80 p-3.5">
                      <div className="font-mono text-[11px] text-sky-300 mb-1">
                        01 / Client &amp; Experience Layer
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {selectedProject.architecture.frontend}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#060913]/80 p-3.5">
                      <div className="font-mono text-[11px] text-indigo-300 mb-1">
                        02 / API &amp; Intelligence Layer
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {selectedProject.architecture.backend}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#060913]/80 p-3.5">
                      <div className="font-mono text-[11px] text-emerald-300 mb-1">
                        03 / Data, Security &amp; Deployment
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {selectedProject.architecture.dataAndInfra}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-slate-300 mb-2.5">
                    Key Engineering Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
                      >
                        <FiCheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack */}
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-slate-300 mb-2.5">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-3 py-1 rounded-lg border border-white/10 bg-white/[0.05] text-slate-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Action Links */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold text-sm hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 flex-1"
                  >
                    <FiExternalLink className="w-4 h-4 shrink-0" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl glass-panel border border-white/15 text-slate-100 font-semibold text-sm hover:border-sky-400/40 hover:bg-white/[0.06] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 flex-1"
                  >
                    <FiGithub className="w-4 h-4 shrink-0" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
