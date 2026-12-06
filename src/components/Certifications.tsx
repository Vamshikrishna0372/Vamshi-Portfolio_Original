import { FiAward, FiExternalLink } from 'react-icons/fi';
import TiltCard from '@/components/ui/TiltCard';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  link: string;
  featured?: boolean;
}

const certifications: CertificationItem[] = [
  {
    title: 'Programming in Java (Elite + Top 1%, 100/100)',
    issuer: 'NPTEL, IIT Kharagpur',
    date: '2026',
    link: 'https://nptel.ac.in/noc/E_Certificate/NPTEL26CS36S75620170904262873',
    featured: true,
  },
  {
    title: 'Java Full Stack Developer Virtual Internship',
    issuer: 'EduSkills Academy (AICTE)',
    date: 'Mar 2026',
    link: 'https://drive.google.com/file/d/1mbMz80-6fxcpSUtih2J52j3PxOBv1Iwh/view?usp=drive_link',
  },
  {
    title: 'Cloud Computing (Elite, 82%)',
    issuer: 'NPTEL',
    date: 'Oct 2026',
    link: 'https://drive.google.com/file/d/1OJT7gOIh_KI7AziJQ9wfVV6z296c4uVh/view?usp=drive_link',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    date: 'Oct 2026',
    link: 'https://drive.google.com/file/d/12_oqOb131ZXJ9iq3cwz7e7UBE5TENEB3/view?usp=drive_link',
  },
  {
    title: 'Operating System Fundamentals',
    issuer: 'NPTEL',
    date: 'Aug–Oct 2025',
    link: 'https://drive.google.com/file/d/1lGy3Yuwx_nDEMg1xKl28zpiE5OPkdPeD/view?usp=sharing',
  },
  {
    title: 'Data Structures in C++',
    issuer: 'Scaler',
    date: 'Aug–Oct 2025',
    link: 'https://drive.google.com/file/d/1F8UIUbgMvCoECYdPpql6pnJEwk66cuDE/view?usp=sharing',
  },
  {
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    date: '2024–2026',
    link: 'https://www.netacad.com/recognitions/verify/90a868fb-3f78-4337-88b8-c34d5077ee22',
  },
  {
    title: 'Introduction to Python',
    issuer: 'DataFlair',
    date: '2024–2026',
    link: 'https://data-flair.training/verify/75AF41E4D7-75A94C525B-758BCAC36A/',
  },
  {
    title: 'Cambridge English: C1 Advanced (CEFR Level C1)',
    issuer: 'Cambridge Assessment',
    date: '2025',
    link: 'https://drive.google.com/file/d/1l9vClsxgRPPUHlIshNpGiQo3q8STJHT9/view?usp=sharing',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/3 -left-20 w-72 h-72 rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Verified Credentials
          </span>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Licenses &amp; <span className="text-sky-300">Certifications</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            9 verified industry, cloud, and university certifications with direct credential verification links.
          </p>
        </SpatialReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <SpatialReveal key={cert.title} delay={index * 0.04}>
              <TiltCard
                className={`glass-panel rounded-2xl p-5 border h-full flex flex-col justify-between ${
                  cert.featured
                    ? 'border-amber-400/35 bg-amber-400/[0.03]'
                    : 'border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300">
                      <FiAward
                        className={`w-3.5 h-3.5 shrink-0 ${
                          cert.featured ? 'text-amber-300' : 'text-sky-400'
                        }`}
                      />
                      <span className="truncate">{cert.issuer}</span>
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-white/10 bg-white/[0.04] text-slate-300 shrink-0">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-50 leading-snug mb-4">
                    {cert.title}
                  </h3>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-sky-300 text-xs font-semibold hover:border-sky-400/40 hover:bg-sky-400/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>Verify Credential</span>
                  </a>
                </div>
              </TiltCard>
            </SpatialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
