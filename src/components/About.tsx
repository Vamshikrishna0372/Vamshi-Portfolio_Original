import { FiCode, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const kpiCards = [
  {
    metric: '100 / 100',
    label: 'NPTEL Java Top 1% National Rank',
    detail: 'IIT Kharagpur Elite Certification',
    accent: 'text-amber-300',
  },
  {
    metric: '8.83 / 10',
    label: 'B.Tech CSE CGPA (MRUH)',
    detail: 'Malla Reddy University • 2024–2028',
    accent: 'text-sky-300',
  },
  {
    metric: '11+',
    label: 'Production & AI Systems Deployed',
    detail: 'Full-Stack, SaaS & Computer Vision',
    accent: 'text-indigo-300',
  },
  {
    metric: '9+',
    label: 'Verified Industry & Cloud Credentials',
    detail: 'NPTEL, AWS, AICTE, Cisco & Cambridge',
    accent: 'text-emerald-300',
  },
];

const engineeringPillars = [
  {
    icon: FiLayers,
    title: 'Full-Stack Architecture',
    desc: 'Java/Spring Boot, MERN, Next.js 14 & FastAPI systems built end-to-end.',
  },
  {
    icon: FiDatabase,
    title: 'Multi-Tenant Data & Auth',
    desc: 'JWT, Google OAuth, RBAC, MongoDB compound indexing & MySQL schemas.',
  },
  {
    icon: FiCpu,
    title: 'Applied AI & Vision',
    desc: 'Dual-LLM failover pipelines, YOLOv8/OpenCV streams & ResNet50 Grad-CAM.',
  },
  {
    icon: FiCode,
    title: 'Production Discipline',
    desc: 'Type-safe TypeScript, unit testing, Git workflows & Vercel/Render deploys.',
  },
];

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-20 w-72 h-72 rounded-full bg-sky-400/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Executive Summary */}
          <div className="lg:col-span-6">
            <SpatialReveal>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-5">
                Executive Profile
              </span>
              <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-5 text-balance">
                Engineering reliable systems from{' '}
                <span className="text-sky-300">schema to cloud</span>
              </h2>
            </SpatialReveal>

            <SpatialReveal delay={0.08} className="space-y-4 text-sm sm:text-base text-slate-300/90 leading-relaxed mb-8">
              <p>
                I&apos;m <strong className="text-slate-100 font-semibold">Nagula Vamshikrishna</strong>, a
                B.Tech Computer Science &amp; Engineering undergraduate at Malla Reddy University (
                <span className="font-mono text-sky-300">CGPA 8.83/10</span>) and Full Stack Developer at{' '}
                <span className="text-slate-100 font-medium">Student-Tech-Genesis</span>.
              </p>
              <p>
                Across <span className="font-mono text-sky-300">11+</span> production full-stack and AI
                platforms, I architect clean, type-safe applications spanning{' '}
                <span className="text-slate-100 font-medium">Java / Spring Boot</span>, the{' '}
                <span className="text-slate-100 font-medium">MERN stack</span>,{' '}
                <span className="text-slate-100 font-medium">TypeScript</span>, and{' '}
                <span className="text-slate-100 font-medium">Python / FastAPI</span>—integrating
                real-time computer vision and resilient multi-LLM pipelines.
              </p>
            </SpatialReveal>

            <SpatialReveal delay={0.14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {engineeringPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="glass-panel rounded-xl p-4 border border-white/10 flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0 text-sky-300">
                      <pillar.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100 mb-1">{pillar.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SpatialReveal>
          </div>

          {/* 4 Glassmorphic KPI Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {kpiCards.map((kpi, idx) => (
              <SpatialReveal key={kpi.label} delay={0.08 + idx * 0.06}>
                <TiltCard className="glass-panel-elevated rounded-2xl p-6 border border-white/10 h-full flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-3">
                      0{idx + 1} / Metric
                    </div>
                    <div className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight mb-2 ${kpi.accent}`}>
                      {kpi.metric}
                    </div>
                    <h3 className="text-base font-semibold text-slate-100 leading-snug mb-2">
                      {kpi.label}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-slate-400 pt-3 border-t border-white/10">
                    {kpi.detail}
                  </p>
                </TiltCard>
              </SpatialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
