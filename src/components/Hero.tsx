import { motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';
import profileImage from '@/components/images/Vamshi.png';
import TiltCard from '@/components/ui/TiltCard';
import { FloatingLayer3D } from '@/components/ui/SpatialMotion';

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="scroll-mt-16 relative min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)] flex items-center py-12 sm:py-16 lg:py-20 overflow-x-clip"
    >
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-sky-400/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative, Metrics & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left">
            <motion.div {...reveal(0.05)} className="mb-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 text-xs sm:text-sm font-medium">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Open to SWE Internships &amp; Full-Stack Roles • Hyderabad, IN</span>
              </div>
            </motion.div>

            <motion.div {...reveal(0.12)}>
              <h1 className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-bold tracking-[-0.03em] leading-[1.08] text-slate-50 text-balance mb-4">
                Nagula{' '}
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  Vamshikrishna
                </span>
              </h1>
            </motion.div>

            <motion.div {...reveal(0.18)}>
              <p className="font-mono text-[clamp(0.78rem,1.35vw,0.98rem)] text-sky-300/90 tracking-tight mb-5">
                Full-Stack Software Engineer • Java • Spring Boot • React • TypeScript • FastAPI
              </p>
            </motion.div>

            <motion.div {...reveal(0.24)}>
              <p className="text-[clamp(0.95rem,1.4vw,1.125rem)] text-slate-300/90 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
                Architecting production-ready full-stack platforms, multi-tenant AI systems, and
                real-time computer vision pipelines—from database schema to cloud deployment.
              </p>
            </motion.div>

            {/* Primary & Secondary Actions */}
            <motion.div {...reveal(0.3)}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 mb-8">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold text-sm sm:text-base shadow-[0_12px_32px_-8px_rgba(56,189,248,0.45)] hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span>Explore Projects</span>
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href="#resume"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl glass-panel border border-white/15 text-slate-100 font-semibold text-sm sm:text-base hover:border-sky-400/40 hover:bg-white/[0.06] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <FiFileText className="w-4 h-4 text-sky-300" />
                  <span>View Resume</span>
                </a>
              </div>
            </motion.div>

            {/* Social Icon Strip */}
            <motion.div {...reveal(0.36)}>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <a
                  href="https://github.com/Vamshikrishna0372"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-sky-300 hover:border-sky-400/40 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <FiGithub className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nagula-vamshikrishna"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-sky-300 hover:border-sky-400/40 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:nagulavamshi1453@gmail.com"
                  aria-label="Send email to Nagula Vamshikrishna"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-sky-300 hover:border-sky-400/40 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <FiMail className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Spatial Portrait Stage */}
          <div className="order-1 lg:order-2 lg:col-span-5 perspective-stage">
            <motion.div {...reveal(0.15)}>
              <div className="max-w-[260px] sm:max-w-[320px] lg:max-w-[400px] mx-auto w-full pt-4 pb-6 lg:py-0 perspective-stage">
                <TiltCard className="glass-panel-elevated rounded-3xl p-4 sm:p-5 lg:p-6 relative overflow-visible border border-white/10">
                  {/* Subtle Architectural Dot Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(rgba(56,189,248,0.12)_1px,transparent_1px)] [background-size:18px_18px]"
                  />

                  {/* Subtle Rim Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-sky-400/15 via-transparent to-indigo-500/15 opacity-70"
                  />

                  {/* Inner Glass Bezel & Portrait */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#060913]/90 aspect-[4/5]">
                    <img
                      src={profileImage}
                      alt="Nagula Vamshikrishna"
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060913]/85 via-[#060913]/30 to-transparent"
                    />
                  </div>

                  {/* Floating Spatial Chip 1: Top-left */}
                  <FloatingLayer3D
                    zOffset={28}
                    className="absolute -top-3 -left-3 sm:-top-4 sm:-left-6 z-30 pointer-events-none"
                  >
                    <div className="glass-panel-elevated rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 border border-sky-400/25 shadow-lg">
                      <span className="font-mono text-[10px] sm:text-xs font-medium text-slate-100 whitespace-nowrap">
                        🏆 NPTEL Java Top 1% (100/100)
                      </span>
                    </div>
                  </FloatingLayer3D>

                  {/* Floating Spatial Chip 2: Bottom-right */}
                  <FloatingLayer3D
                    zOffset={36}
                    delay={1.2}
                    className="absolute bottom-14 -right-3 sm:bottom-16 sm:-right-6 z-30 pointer-events-none"
                  >
                    <div className="glass-panel-elevated rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 border border-indigo-400/25 shadow-lg">
                      <span className="font-mono text-[10px] sm:text-xs font-medium text-slate-100 whitespace-nowrap">
                        🎓 B.Tech CSE • CGPA 8.83/10
                      </span>
                    </div>
                  </FloatingLayer3D>

                  {/* Floating Spatial Chip 3: Bottom-left telemetry bar */}
                  <FloatingLayer3D
                    zOffset={20}
                    delay={0.6}
                    className="absolute -bottom-3 left-2 right-2 sm:-bottom-4 sm:left-4 sm:right-auto z-30 pointer-events-none"
                  >
                    <div className="glass-panel-elevated rounded-xl px-3 py-2 border border-white/15 shadow-lg flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-sky-400 shrink-0" />
                      <span className="font-mono text-[10px] sm:text-xs text-slate-200 truncate">
                        11+ Production &amp; AI Builds • MERN / Java / FastAPI
                      </span>
                    </div>
                  </FloatingLayer3D>
                </TiltCard>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
