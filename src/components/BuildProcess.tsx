import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaLightbulb, FaDraftingCompass, FaTools, FaCode, FaRocket } from 'react-icons/fa';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const steps = [
  {
    icon: FaLightbulb,
    title: 'Understand',
    subtitle: 'Problem Analysis',
    description: 'Deep dive into requirements, identify core challenges, and define clear objectives.',
    color: '#FFD93D',
  },
  {
    icon: FaDraftingCompass,
    title: 'Design',
    subtitle: 'Solution Architecture',
    description: 'Create system design, plan data flow, and establish component structure.',
    color: '#6BCB77',
  },
  {
    icon: FaTools,
    title: 'Choose Stack',
    subtitle: 'Technology Selection',
    description: 'Select optimal technologies based on project requirements and scalability needs.',
    color: '#4D96FF',
  },
  {
    icon: FaCode,
    title: 'Develop & Test',
    subtitle: 'Implementation',
    description: 'Write clean, maintainable code with comprehensive testing at each stage.',
    color: '#FF6B6B',
  },
  {
    icon: FaRocket,
    title: 'Optimize & Deploy',
    subtitle: 'Launch',
    description: 'Performance optimization, security hardening, and seamless deployment.',
    color: '#C77DFF',
  },
];

const BuildProcess = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section id="build-process" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip" ref={ref}>
      {/* Background */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-primary/5 to-transparent rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center mb-14">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Engineering Workflow
          </span>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            How I <span className="text-sky-300">Build Software</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90 max-w-2xl mx-auto">
            A systematic approach to creating efficient, scalable, and maintainable solutions.
          </p>
        </SpatialReveal>

        {/* Process Flow - Desktop */}
        <div className="hidden lg:block relative">
          {/* Connection Line */}
          <motion.div
            className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ transformOrigin: 'left' }}
          />
          
          <div className="grid grid-cols-5 gap-4 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative flex flex-col items-center"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.2 }}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
              >
                {/* Step Number */}
                <motion.div
                  className="absolute -top-8 text-5xl font-heading font-bold text-muted-foreground/20"
                  animate={activeStep === index ? { scale: 1.2, color: step.color } : {}}
                >
                  0{index + 1}
                </motion.div>
                
                {/* Icon Circle */}
                <motion.div
                  className="relative z-10 w-20 h-20 rounded-full glass-panel border border-white/10 flex items-center justify-center cursor-pointer mb-6"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: activeStep === index 
                      ? `0 0 40px ${step.color}60`
                      : `0 0 20px ${step.color}20`,
                  }}
                >
                  <motion.div
                    animate={activeStep === index ? { rotate: 360 } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <step.icon className="w-8 h-8" style={{ color: step.color }} />
                  </motion.div>
                </motion.div>
                
                {/* Content */}
                <div className="text-center">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-primary mb-2">{step.subtitle}</p>
                  <motion.p
                    className="text-sm text-muted-foreground"
                    animate={{ 
                      opacity: activeStep === index ? 1 : 0.7,
                      y: activeStep === index ? 0 : 5
                    }}
                  >
                    {step.description}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process Flow - Mobile */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="relative flex gap-4"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              {/* Timeline Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-primary to-secondary" />
              )}
              
              {/* Icon */}
              <motion.div
                className="relative z-10 w-12 h-12 rounded-full glass-panel border border-white/10 flex items-center justify-center flex-shrink-0"
                whileHover={{ scale: 1.1, boxShadow: `0 0 30px ${step.color}50` }}
              >
                <step.icon className="w-6 h-6" style={{ color: step.color }} />
              </motion.div>
              
              {/* Content */}
              <div className="flex-1 glass-panel border border-white/10 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-primary font-mono">0{index + 1}</span>
                  <h3 className="font-heading font-bold text-foreground">{step.title}</h3>
                </div>
                <p className="text-xs text-primary mb-1">{step.subtitle}</p>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildProcess;
