import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard = ({ children, className = '' }: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isTouchOrNoHover, setIsTouchOrNoHover] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(hover: none)');
    const updateTouchState = () => setIsTouchOrNoHover(mediaQuery.matches);
    updateTouchState();

    mediaQuery.addEventListener('change', updateTouchState);
    return () => mediaQuery.removeEventListener('change', updateTouchState);
  }, []);

  const disableTilt = isTouchOrNoHover || Boolean(prefersReducedMotion);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-6deg', '6deg']);

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.14), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableTilt || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    const xPct = Math.max(-0.5, Math.min(0.5, localX / rect.width - 0.5));
    const yPct = Math.max(-0.5, Math.min(0.5, localY / rect.height - 0.5));

    x.set(xPct);
    y.set(yPct);
    mouseX.set(localX);
    mouseY.set(localY);
  };

  const handleMouseEnter = () => {
    if (disableTilt) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: '1200px' }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={isTouchOrNoHover && !prefersReducedMotion ? { scale: 0.985 } : undefined}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        style={
          disableTilt
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative h-full ${className}`}
      >
        {!disableTilt && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
            style={{
              background: spotlightBackground,
              opacity: isHovered ? 1 : 0,
            }}
          />
        )}
        <div className="relative z-10 h-full">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default TiltCard;
