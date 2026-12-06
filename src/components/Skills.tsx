import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiLayout,
  FiServer,
} from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

type SkillDomain =
  | 'All Domains'
  | 'Backend & Systems'
  | 'Frontend & UI'
  | 'Databases & Cloud'
  | 'AI & Computer Vision';

interface SkillEntry {
  name: string;
  context: string;
}

interface SkillModule {
  id: string;
  title: string;
  domain: Exclude<SkillDomain, 'All Domains'>;
  secondaryDomains?: Exclude<SkillDomain, 'All Domains'>[];
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  skills: SkillEntry[];
}

const domainTabs: SkillDomain[] = [
  'All Domains',
  'Backend & Systems',
  'Frontend & UI',
  'Databases & Cloud',
  'AI & Computer Vision',
];

const skillModules: SkillModule[] = [
  {
    id: 'languages',
    title: 'Languages',
    domain: 'Backend & Systems',
    secondaryDomains: ['Frontend & UI', 'AI & Computer Vision'],
    icon: FiCode,
    tag: 'CORE SYNTAX',
    skills: [
      { name: 'Java', context: 'NPTEL Top 1% 100/100' },
      { name: 'TypeScript', context: 'Strict Type-Safe SPAs' },
      { name: 'JavaScript (ES6+)', context: 'Async & Full-Stack' },
      { name: 'Python', context: 'FastAPI & ML Pipelines' },
      { name: 'SQL', context: 'Relational Queries & Joins' },
      { name: 'C++', context: 'DSA & Problem Solving' },
    ],
  },
  {
    id: 'backend-apis',
    title: 'Backend & APIs',
    domain: 'Backend & Systems',
    icon: FiServer,
    tag: 'SERVICES & AUTH',
    skills: [
      { name: 'Spring Boot', context: 'Enterprise Java APIs' },
      { name: 'Node.js', context: 'Event-Driven Services' },
      { name: 'Express.js', context: 'REST Middleware' },
      { name: 'FastAPI', context: 'Async Python & Pydantic' },
      { name: 'RESTful APIs', context: 'Resource & Schema Design' },
      { name: 'JWT & Google OAuth', context: 'Stateless Auth Flows' },
      { name: 'RBAC', context: 'Multi-Tier Permissions' },
    ],
  },
  {
    id: 'frontend-ui',
    title: 'Frontend & Spatial UI',
    domain: 'Frontend & UI',
    icon: FiLayout,
    tag: 'INTERFACE & 3D',
    skills: [
      { name: 'React.js', context: 'Hooks & Concurrent UI' },
      { name: 'Next.js 14', context: 'App Router & Portals' },
      { name: 'Tailwind CSS', context: 'Design Token Systems' },
      { name: 'Framer Motion', context: '60fps Spatial Motion' },
      { name: 'HTML5 / CSS3', context: 'Semantic & Accessible' },
      { name: 'Responsive Design', context: '375px Mobile-First' },
    ],
  },
  {
    id: 'databases-cloud',
    title: 'Databases, Payments & Cloud',
    domain: 'Databases & Cloud',
    icon: FiCloud,
    tag: 'DATA & OPS',
    skills: [
      { name: 'MongoDB', context: 'Compound Indexing' },
      { name: 'MySQL', context: 'Normalized Schemas' },
      { name: 'AWS Cloud Essentials', context: 'IAM, EC2 & S3 Basics' },
      { name: 'Razorpay API', context: 'Verified Checkout' },
      { name: 'Vercel / Render', context: 'Cloud Deployments' },
      { name: 'Git & GitHub', context: 'Branching & Reviews' },
      { name: 'Postman', context: 'API Contract Testing' },
      { name: 'Unit Testing', context: 'Regression Verification' },
    ],
  },
  {
    id: 'ai-cv',
    title: 'AI & Computer Vision',
    domain: 'AI & Computer Vision',
    icon: FiCpu,
    tag: 'VISION & LLMS',
    skills: [
      { name: 'YOLOv8', context: 'Real-Time Detection' },
      { name: 'OpenCV', context: 'CCTV Stream Analysis' },
      { name: 'ResNet50 / Grad-CAM', context: 'Explainable Diagnostics' },
      { name: 'LLM Orchestration', context: 'Gemini & Groq Failover' },
      { name: 'Scikit-learn', context: 'Decision Trees & ML' },
      { name: 'Pandas & NumPy', context: 'Feature Pipelines' },
      { name: 'Prompt Engineering', context: 'Structured Chaining' },
    ],
  },
];

const Skills = () => {
  const [activeDomain, setActiveDomain] = useState<SkillDomain>('All Domains');

  const visibleModules =
    activeDomain === 'All Domains'
      ? skillModules
      : skillModules.filter(
          (m) => m.domain === activeDomain || m.secondaryDomains?.includes(activeDomain)
        );

  return (
    <section id="skills" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-20 w-72 h-72 rounded-full bg-sky-400/10 blur-[120px] -translate-y-1/2"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Technical Matrix
          </span>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Engineering <span className="text-sky-300">Skills &amp; Stack</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            Production tooling across backend systems, spatial frontend interfaces, cloud data stores, and applied AI.
          </p>
        </SpatialReveal>

        {/* Domain Filter Tabs */}
        <div className="relative z-20 mb-10">
          <div
            role="tablist"
            aria-label="Filter skills by engineering domain"
            className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 snap-x"
          >
            {domainTabs.map((tab) => {
              const isActive = activeDomain === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDomain(tab)}
                  className={`relative inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl whitespace-nowrap snap-start text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'text-slate-50'
                      : 'text-slate-400 hover:text-slate-200 glass-panel border border-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-domain-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-400/20 to-indigo-500/20 border border-sky-400/40 shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modules Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={mod.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={visibleModules.length === 5 && mod.id === 'ai-cv' ? 'md:col-span-2' : ''}
                >
                  <TiltCard className="glass-panel-elevated rounded-2xl p-6 border border-white/10 h-full">
                    <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-50">{mod.title}</h3>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-sky-300 shrink-0">
                        {mod.tag}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {mod.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#060913]/75 px-3.5 py-2.5 hover:border-sky-400/35 transition-colors"
                        >
                          <span className="text-sm font-medium text-slate-100 truncate">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[11px] text-sky-300/90 shrink-0 text-right">
                            {skill.context}
                          </span>
                        </div>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
