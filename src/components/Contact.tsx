import { useState } from 'react';
import { FiGithub, FiGlobe, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { toast } from 'sonner';
import { SpatialReveal } from '@/components/ui/SpatialMotion';
import TiltCard from '@/components/ui/TiltCard';

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'nagulavamshi1453@gmail.com',
    href: 'mailto:nagulavamshi1453@gmail.com',
    external: false,
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 6305844568',
    href: 'tel:+916305844568',
    external: false,
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Hyderabad, Telangana, India',
    href: '#contact',
    external: false,
  },
  {
    icon: FiGlobe,
    label: 'Portfolio',
    value: 'nagulavamshikrishna.vercel.app',
    href: 'https://nagulavamshikrishna.vercel.app',
    external: true,
  },
];

const socialLinks = [
  {
    icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/Vamshikrishna0372',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nagula-vamshikrishna',
  },
  {
    icon: FiMail,
    label: 'Email',
    href: 'mailto:nagulavamshi1453@gmail.com',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const promise = async () => {
      const response = await fetch('https://vamshi-portfolio-original.onrender.com/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to send message');
      }
      return data;
    };

    toast.promise(promise(), {
      loading: 'Sending your message...',
      success: () => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitting(false);
        return 'Message sent successfully! Check your inbox for confirmation.';
      },
      error: (err) => {
        setIsSubmitting(false);
        return err.message || 'Could not send message. Please try again.';
      },
    });
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-sky-400/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Get In Touch
          </span>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Let&apos;s <span className="text-sky-300">Connect</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90">
            Open to Software Engineering internships, full-stack roles, and technical collaborations.
          </p>
        </SpatialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <SpatialReveal delay={0.05}>
              <TiltCard className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
                <h3 className="text-xl font-bold text-slate-50 mb-6">Direct Channels</h3>

                <div className="space-y-3 mb-8">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3.5 min-h-[48px] p-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.04] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <div className="w-11 h-11 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 shrink-0 group-hover:border-sky-400/40 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                            {item.label}
                          </p>
                          <p className="text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors truncate">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                    Developer Profiles
                  </p>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          aria-label={link.label}
                          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-sky-300 hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <Icon className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </TiltCard>
            </SpatialReveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <SpatialReveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                className="glass-panel-elevated rounded-2xl p-6 sm:p-8 border border-white/10 space-y-5"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Rivera"
                    required
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#060913]/85 border border-white/10 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    required
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#060913]/85 border border-white/10 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role details, project scope, or collaboration ideas..."
                    required
                    className="w-full min-h-[120px] px-4 py-3 rounded-xl bg-[#060913]/85 border border-white/10 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] px-6 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-[0_12px_32px_-8px_rgba(56,189,248,0.4)] hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="w-4 h-4 shrink-0" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </SpatialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
