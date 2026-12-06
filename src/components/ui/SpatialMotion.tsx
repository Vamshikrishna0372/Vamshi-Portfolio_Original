import { motion, useReducedMotion } from 'framer-motion';

interface SpatialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Viewport-triggered entrance reveal with subtle spatial scale and lift.
 */
export const SpatialReveal = ({
  children,
  className = '',
  delay = 0,
}: SpatialRevealProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface FloatingLayer3DProps {
  children: React.ReactNode;
  className?: string;
  zOffset?: number;
  duration?: number;
  delay?: number;
}

/**
 * Continuous GPU-composited sine-wave floating wrapper with optional 3D depth offset.
 */
export const FloatingLayer3D = ({
  children,
  className = '',
  zOffset = 0,
  duration = 6,
  delay = 0,
}: FloatingLayer3DProps) => {
  const prefersReducedMotion = useReducedMotion();

  const zStyle =
    zOffset !== 0
      ? { transform: `translateZ(${zOffset}px)`, transformStyle: 'preserve-3d' as const }
      : { transformStyle: 'preserve-3d' as const };

  if (prefersReducedMotion) {
    return (
      <div style={zStyle} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div style={zStyle} className={className}>
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </div>
  );
};
