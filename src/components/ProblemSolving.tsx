import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaQuoteLeft, FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const philosophyLines = [
  { text: 'I focus on writing clean, efficient, and maintainable code', icon: FaCode },
  { text: 'while continuously improving performance, scalability, and user experience.', icon: FaRocket },
  { text: 'Every problem is an opportunity to learn and grow.', icon: FaLightbulb },
];

const ProblemSolving = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="philosophy" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip" ref={ref}>
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <motion.div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full"
        style={{
          background: 'radial-gradient(circle, hsla(var(--primary), 0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center mb-12">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Engineering Mindset
          </span>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-slate-50">
            Problem Solving <span className="text-sky-300">Mindset</span>
          </h2>
        </SpatialReveal>

        <motion.div
          className="max-w-4xl mx-auto glass-panel-elevated border border-white/10 p-6 sm:p-10 rounded-2xl relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          {/* Quote Icon */}
          <motion.div
            className="absolute -top-6 left-8 w-12 h-12 rounded-xl bg-primary flex items-center justify-center"
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaQuoteLeft className="w-6 h-6 text-primary-foreground" />
          </motion.div>

          <div className="space-y-6 mt-4">
            {philosophyLines.map((line, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.2 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                >
                  <line.icon className="w-5 h-5 text-secondary" />
                </motion.div>
                <motion.p
                  className="text-lg md:text-xl text-foreground leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.2 }}
                >
                  {line.text}
                </motion.p>
              </motion.div>
            ))}
          </div>

          {/* Decorative Elements */}
          <motion.div
            className="absolute bottom-4 right-4 text-6xl font-heading font-bold text-muted-foreground/10"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
          >
            &ldquo;
          </motion.div>
        </motion.div>

        {/* Additional Mindset Points */}
        <div className="grid md:grid-cols-3 gap-5 mt-10 max-w-4xl mx-auto">
          {[
            { title: 'Think First', desc: 'Understand before implementing' },
            { title: 'Keep It Simple', desc: 'Complexity is the enemy of reliability' },
            { title: 'Never Stop Learning', desc: 'Technology evolves, so should I' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="glass-panel border border-white/10 p-6 rounded-xl text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <h4 className="font-semibold text-lg text-sky-300 mb-2">{item.title}</h4>
              <p className="text-sm text-slate-300/90">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSolving;
