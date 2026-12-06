import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiBriefcase,
  FiCode,
  FiFileText,
  FiFolder,
  FiGithub,
  FiHome,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';

export type NavSectionId =
  | 'hero'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'achievements'
  | 'resume'
  | 'contact';

const TRACKED_SECTIONS: NavSectionId[] = [
  'hero',
  'skills',
  'experience',
  'projects',
  'achievements',
  'contact',
];

const desktopNavItems: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const mobileDockItems: {
  id: Exclude<NavSectionId, 'achievements' | 'resume'>;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'hero', label: 'Home', href: '#hero', icon: FiHome },
  { id: 'projects', label: 'Projects', href: '#projects', icon: FiFolder },
  { id: 'experience', label: 'Experience', href: '#experience', icon: FiBriefcase },
  { id: 'skills', label: 'Skills', href: '#skills', icon: FiCode },
  { id: 'contact', label: 'Contact', href: '#contact', icon: FiMail },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');

  useEffect(() => {
    let rafId: number | null = null;

    const resolveActiveSection = () => {
      if (window.location.hash === '#resume') {
        setActiveSection('resume');
        return;
      }

      if (window.scrollY < 80) {
        setActiveSection('hero');
        return;
      }

      const scrollBottom = window.innerHeight + window.scrollY;
      if (scrollBottom >= document.documentElement.scrollHeight - 48) {
        setActiveSection('contact');
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current: NavSectionId = 'hero';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        resolveActiveSection();
        rafId = null;
      });
    };

    const observer = new IntersectionObserver(
      () => {
        resolveActiveSection();
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.15, 0.5],
      }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    resolveActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const mobileActiveId =
    activeSection === 'achievements'
      ? 'projects'
      : activeSection === 'resume'
        ? null
        : activeSection;

  return (
    <>
      {/* Mobile Compact Top Header (< 768px) */}
      <header className="sticky top-0 z-40 h-14 px-4 glass-panel border-x-0 border-t-0 flex items-center justify-between md:hidden">
        <a
          href="#hero"
          className="flex items-center gap-2.5 min-h-[44px] pr-2 text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-lg"
        >
          <img
            src="/vk-brand.png"
            alt="Vamshi.dev logo"
            className="w-7 h-7 rounded-lg object-cover ring-1 ring-white/15"
          />
          <span className="font-mono text-sm font-semibold tracking-tight">
            Vamshi<span className="text-sky-400">.dev</span>
          </span>
        </a>

        <a
          href="#resume"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-4 rounded-full bg-sky-400/10 border border-sky-400/30 text-sky-300 text-xs font-semibold hover:bg-sky-400/20 active:scale-[0.97] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
        >
          <FiFileText className="w-4 h-4 shrink-0" />
          <span>Resume</span>
        </a>
      </header>

      {/* Mobile Floating Bottom Glassmorphic Dock (< 768px) */}
      <nav
        aria-label="Mobile primary navigation"
        className="fixed bottom-3 left-3 right-3 z-50 glass-panel-elevated rounded-2xl px-2 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="grid grid-cols-5 gap-1 items-center">
          {mobileDockItems.map((item) => {
            const Icon = item.icon;
            const isActive = mobileActiveId === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex flex-col items-center justify-center min-w-[48px] min-h-[44px] rounded-xl px-1 py-1 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${
                  isActive ? 'text-sky-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-sky-400/15 border border-sky-400/30 shadow-[0_0_16px_rgba(56,189,248,0.18)]"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4 mb-0.5 shrink-0" />
                <span className="relative z-10 leading-none tracking-tight truncate max-w-full">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Desktop Sticky Translucent Glass Header (>= 768px) */}
      <header className="hidden md:block sticky top-0 z-50 h-16 glass-panel border-x-0 border-t-0">
        <div className="max-w-7xl mx-auto h-full px-4 lg:px-6 flex items-center justify-between gap-2 lg:gap-6">
          {/* Brand Mark */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 min-h-[44px] pr-1 text-slate-100 hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-lg"
          >
            <img
              src="/vk-brand.png"
              alt="Vamshi.dev logo"
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-white/15"
            />
            <span className="font-mono text-sm lg:text-base font-semibold tracking-tight">
              Vamshi<span className="text-sky-400">.dev</span>
            </span>
          </a>

          {/* Center Horizontal Nav Links */}
          <nav aria-label="Desktop primary navigation" className="flex items-center gap-0.5 lg:gap-1.5">
            {desktopNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    if (item.id !== 'resume') {
                      setActiveSection(item.id);
                    }
                  }}
                  className={`relative inline-flex items-center justify-center min-h-[40px] px-2 lg:px-3 py-2 text-xs lg:text-sm font-medium transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${
                    isActive
                      ? 'text-slate-50'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shadow-[0_0_10px_rgba(56,189,248,0.6)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Socials & Primary CTA */}
          <div className="flex items-center gap-1.5 lg:gap-2.5 shrink-0">
            <a
              href="https://github.com/Vamshikrishna0372"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-sky-300 hover:border-sky-400/40 hover:bg-sky-400/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/nagula-vamshikrishna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:text-sky-300 hover:border-sky-400/40 hover:bg-sky-400/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[40px] px-3 lg:px-4 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold text-xs lg:text-sm shadow-[0_0_24px_rgba(56,189,248,0.28)] hover:brightness-110 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="hidden lg:inline">Hire / Contact</span>
              <span className="lg:hidden">Hire</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
