import { FiCalendar, FiCheckCircle, FiExternalLink, FiMapPin } from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const experiences = [
  {
    title: 'Full Stack Developer',
    company: 'Student-Tech-Genesis',
    type: 'Engineering Team',
    location: 'Hyderabad, India',
    period: 'Jan 2025 – Present',
    link: 'https://student-tech-genesis.netlify.app/',
    highlights: [
      'Architected multi-user web platforms using React.js, Node.js, Express.js, and MongoDB for end-to-end workflows.',
      'Engineered RESTful APIs with JWT authentication and Role-Based Access Control (RBAC) across user tiers.',
      'Delivered responsive frontend interfaces and modular backend services across unit testing, Git workflows, and cloud deployment.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT & RBAC'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Career Timeline
          </span>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Engineering <span className="text-sky-300">Experience</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            Hands-on production delivery across full-stack architecture, security, and cloud workflows.
          </p>
        </SpatialReveal>

        {/* Timeline Rail */}
        <div className="relative pl-6 sm:pl-8 border-l border-cyan-400/30 space-y-8">
          {experiences.map((exp, index) => (
            <SpatialReveal key={exp.title + exp.company} delay={index * 0.1} className="relative">
              {/* Glowing Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-sky-400 ring-4 ring-[#060913] shadow-[0_0_16px_rgba(56,189,248,0.75)]"
              />

              <TiltCard className="glass-panel-elevated rounded-2xl p-6 sm:p-8 border border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-300 mb-2">
                      <FiCalendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-50 tracking-tight">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
                      <span className="font-semibold text-indigo-300">{exp.company}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400">{exp.type}</span>
                      <span className="text-slate-500">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <FiMapPin className="w-3.5 h-3.5 text-sky-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl glass-panel border border-white/15 text-sky-300 text-xs sm:text-sm font-semibold hover:border-sky-400/40 hover:bg-sky-400/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <FiExternalLink className="w-4 h-4 shrink-0" />
                    <span>Visit Organization</span>
                  </a>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300/95 leading-relaxed"
                    >
                      <FiCheckCircle className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </SpatialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
