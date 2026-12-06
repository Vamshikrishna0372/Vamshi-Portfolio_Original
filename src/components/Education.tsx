import { FiAward, FiBookOpen, FiCalendar, FiCpu, FiMapPin } from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Malla Reddy University',
    location: 'Hyderabad',
    period: '2024 – 2028',
    badge: 'CGPA: 8.83/10',
    icon: FiCpu,
    focus: 'Core Computer Science, Full-Stack Engineering & Applied AI/ML',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Sri Rama Krishna Jr. College',
    location: 'Kamareddy',
    period: '2022 – 2024',
    badge: '94.3%',
    icon: FiBookOpen,
    focus: 'Mathematics, Physics & Chemistry',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Z.P.H.S Domakonda',
    location: 'Kamareddy',
    period: '2022',
    badge: 'GPA: 9.2/10',
    icon: FiAward,
    focus: 'Foundational Sciences & Mathematics Excellence',
  },
];

const Education = () => {
  return (
    <section id="education" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-20 w-72 h-72 rounded-full bg-sky-400/10 blur-[120px]"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Academic Track
          </span>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Education &amp; <span className="text-sky-300">Credentials</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            Academic foundation backing systems programming, algorithms, and full-stack software engineering.
          </p>
        </SpatialReveal>

        <div className="relative pl-6 sm:pl-8 border-l border-cyan-400/30 space-y-6">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <SpatialReveal key={edu.institution} delay={index * 0.08} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-indigo-400 ring-4 ring-[#060913] shadow-[0_0_16px_rgba(99,102,241,0.75)]"
                />

                <TiltCard className="glass-panel rounded-2xl p-6 border border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-50 leading-snug">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium text-indigo-300">{edu.institution}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center self-start sm:self-center font-mono text-xs font-semibold px-3 py-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-300 shrink-0">
                      {edu.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300/90 mb-4">{edu.focus}</p>

                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400 pt-3 border-t border-white/10">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="w-3.5 h-3.5 text-sky-400" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-indigo-400" />
                      {edu.location}
                    </span>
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

export default Education;
