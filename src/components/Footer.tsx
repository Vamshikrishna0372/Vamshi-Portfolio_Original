import { FiGithub, FiGlobe, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-white/10 glass-panel border-x-0 border-b-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-slate-400 text-center md:text-left">
            <span className="font-mono text-sm font-semibold text-slate-100">
              Vamshi<span className="text-sky-400">.dev</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs sm:text-sm">
              © {currentYear} Nagula Vamshikrishna. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Vamshikrishna0372"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-sky-300 hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/nagula-vamshikrishna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-sky-300 hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://nagulavamshikrishna.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio Website"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-sky-300 hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FiGlobe className="w-4 h-4" />
            </a>
            <a
              href="mailto:nagulavamshi1453@gmail.com"
              aria-label="Email"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-sky-300 hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FiMail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
