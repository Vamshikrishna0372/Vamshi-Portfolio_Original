import { FiAward, FiCode, FiExternalLink, FiTrendingUp, FiZap } from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const achievements = [
  {
    icon: FiAward,
    badge: 'National Top 1% • 100/100',
    title: 'Top 1% National Rank (100/100) — NPTEL Programming in Java (IIT Kharagpur)',
    description:
      "Perfect score in India's national Java certification across OOP, collections, multithreading, and exception handling.",
    metric: '100/100',
    link: 'https://nptel.ac.in/noc/E_Certificate/NPTEL26CS36S75620170904262873',
    ctaLabel: 'Verify Certificate',
    accent: 'text-amber-300',
    badgeClass: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  },
  {
    icon: FiZap,
    badge: 'Venture Capital Hackathon',
    title: 'Top 5 Finalist — Venture Capital Hackathon (Malla Reddy University)',
    description:
      'Engineered AI Business Strategy Co-Pilot (React, FastAPI, MongoDB) with multi-tenant isolation and dual-LLM failover.',
    metric: 'Top 5',
    link: 'https://ai-business-strategy-copilot.vercel.app/',
    ctaLabel: 'Open Live Demo',
    accent: 'text-sky-300',
    badgeClass: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  },
  {
    icon: FiTrendingUp,
    badge: 'Campus Hackathon',
    title: 'Top 2 Finalist — Campus Hackathon',
    description:
      'Built Eventra (React, TypeScript, FastAPI, MongoDB) featuring Razorpay checkout and QR anti-duplicate check-in.',
    metric: 'Top 2',
    link: 'https://eventra-iota-mocha.vercel.app/',
    ctaLabel: 'Open Live Demo',
    accent: 'text-indigo-300',
    badgeClass: 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300',
  },
  {
    icon: FiCode,
    badge: 'Competitive Coding',
    title: '3rd Place — 7-Hour Coding Challenge (Malla Reddy University)',
    description:
      'Placed 3rd across multi-round algorithmic debugging and full-stack problem-solving rounds.',
    metric: '3rd Place',
    link: 'https://drive.google.com/file/d/1YrW9Zbwr8T1y93-hE2FfxUAYaIqFucwx/view?usp=sharing',
    ctaLabel: 'View Certificate',
    accent: 'text-emerald-300',
    badgeClass: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-20 w-80 h-80 rounded-full bg-sky-400/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Verified Honors
          </span>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Achievements &amp; <span className="text-sky-300">Hackathon Wins</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            National academic distinction and podium finishes across full-stack, AI, and algorithmic engineering events.
          </p>
        </SpatialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <SpatialReveal key={item.title} delay={index * 0.07}>
                <TiltCard className="glass-panel-elevated rounded-2xl p-6 border border-white/10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-sky-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg border font-mono text-[11px] font-medium ${item.badgeClass}`}
                        >
                          {item.badge}
                        </span>
                      </div>

                      <span className={`font-mono text-lg sm:text-xl font-bold shrink-0 ${item.accent}`}>
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-50 leading-snug mb-2.5">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-300/90 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-sky-400/10 border border-sky-400/30 text-sky-200 text-xs sm:text-sm font-semibold hover:bg-sky-400/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <FiExternalLink className="w-4 h-4 shrink-0" />
                      <span>{item.ctaLabel}</span>
                    </a>
                  </div>
                </TiltCard>
              </SpatialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
