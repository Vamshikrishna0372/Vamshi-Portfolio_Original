import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { FaAward, FaBrain, FaCode, FaGithub, FaLayerGroup, FaServer } from 'react-icons/fa';
import { SpatialReveal } from '@/components/ui/SpatialMotion';
import TiltCard from '@/components/ui/TiltCard';

const stats = [
  {
    icon: FaLayerGroup,
    value: 11,
    suffix: '+',
    label: 'Production & AI Builds',
    description: 'Full-stack, SaaS & CV systems',
    accent: 'text-sky-300',
  },
  {
    icon: FaAward,
    value: 100,
    suffix: '/100',
    label: 'NPTEL Java Score',
    description: 'Top 1% National Rank (IIT-KGP)',
    accent: 'text-amber-300',
  },
  {
    icon: FaServer,
    value: 50,
    suffix: '+',
    label: 'REST & FastAPI Endpoints',
    description: 'JWT, OAuth & RBAC protected',
    accent: 'text-indigo-300',
  },
  {
    icon: FaBrain,
    value: 9,
    suffix: '+',
    label: 'Verified Credentials',
    description: 'NPTEL, AWS, AICTE & Cisco',
    accent: 'text-emerald-300',
  },
  {
    icon: FaCode,
    value: 4,
    suffix: '',
    label: 'Hackathon & Coding Awards',
    description: 'Top 2, Top 5 & 3rd Place wins',
    accent: 'text-sky-300',
  },
  {
    icon: FaGithub,
    value: 500,
    suffix: '+',
    label: 'Git Commits',
    description: 'Clean branching & CI workflows',
    accent: 'text-slate-200',
  },
];

const AnimatedNumber = ({
  value,
  suffix,
  isInView,
  duration = 1400,
}: {
  value: number;
  suffix: string;
  isInView: boolean;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const steps = 45;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isInView, duration]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const LiveStats = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="stats" className="scroll-mt-20 py-16 md:py-24 relative overflow-x-clip" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Engineering Telemetry
          </span>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Verified <span className="text-sky-300">Output Metrics</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            Measured delivery across production web apps, competitive hackathons, and cloud certifications.
          </p>
        </SpatialReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {stats.map((stat, index) => (
            <SpatialReveal key={stat.label} delay={index * 0.05}>
              <TiltCard className="glass-panel rounded-2xl p-6 border border-white/10 h-full text-center flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center mb-4 text-sky-300">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className={`font-mono font-bold text-3xl sm:text-4xl mb-1.5 ${stat.accent}`}>
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} isInView={isInView} />
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-100 mb-1">
                  {stat.label}
                </p>
                <p className="font-mono text-xs text-slate-400">{stat.description}</p>
              </TiltCard>
            </SpatialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveStats;
