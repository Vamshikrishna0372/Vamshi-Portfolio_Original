import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaReact, FaNodeJs, FaDatabase, FaAws, FaLinux, FaNetworkWired } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiJavascript, SiTypescript } from 'react-icons/si';
import { SpatialReveal } from '@/components/ui/SpatialMotion';

const techNodes = [
  // Frontend
  { id: 'react', name: 'React', icon: FaReact, color: '#61DAFB', category: 'Frontend', x: 20, y: 30 },
  { id: 'js', name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'Frontend', x: 10, y: 50 },
  { id: 'ts', name: 'TypeScript', icon: SiTypescript, color: '#3178C6', category: 'Frontend', x: 30, y: 50 },
  
  // Backend
  { id: 'node', name: 'Node.js', icon: FaNodeJs, color: '#339933', category: 'Backend', x: 50, y: 30 },
  { id: 'express', name: 'Express', icon: SiExpress, color: '#FFFFFF', category: 'Backend', x: 50, y: 50 },
  
  // Database
  { id: 'mongodb', name: 'MongoDB', icon: SiMongodb, color: '#47A248', category: 'Database', x: 80, y: 30 },
  { id: 'sql', name: 'SQL', icon: FaDatabase, color: '#00758F', category: 'Database', x: 80, y: 50 },
  
  // Infrastructure
  { id: 'aws', name: 'AWS', icon: FaAws, color: '#FF9900', category: 'Cloud', x: 50, y: 70 },
  { id: 'linux', name: 'Linux', icon: FaLinux, color: '#FCC624', category: 'OS', x: 20, y: 70 },
  { id: 'network', name: 'Networks', icon: FaNetworkWired, color: '#00F5FF', category: 'Infrastructure', x: 80, y: 70 },
];

const connections = [
  { from: 'react', to: 'node' },
  { from: 'js', to: 'react' },
  { from: 'ts', to: 'react' },
  { from: 'node', to: 'express' },
  { from: 'express', to: 'mongodb' },
  { from: 'express', to: 'sql' },
  { from: 'node', to: 'aws' },
  { from: 'aws', to: 'mongodb' },
  { from: 'linux', to: 'node' },
  { from: 'network', to: 'aws' },
];

const TechStackMap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const categories = [...new Set(techNodes.map(n => n.category))];

  const getNodeById = (id: string) => techNodes.find(n => n.id === id);

  return (
    <section id="tech-map" className="scroll-mt-20 py-20 md:py-28 relative overflow-x-clip" ref={ref}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SpatialReveal className="text-center mb-12">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full glass-panel border border-white/10 font-mono text-xs uppercase tracking-wider text-sky-300 mb-4">
            Architecture Graph
          </span>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-slate-50 mb-3">
            Tech Stack <span className="text-sky-300">Visual Map</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90 max-w-2xl mx-auto">
            A visual representation of how my technologies connect and work together.
          </p>
        </SpatialReveal>

        {/* Category Legend */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                hoveredCategory === category 
                  ? 'bg-sky-400/20 border border-sky-400/40 text-sky-200' 
                  : 'glass-panel border border-white/10 text-slate-300 hover:text-slate-100'
              }`}
              onClick={() => setHoveredCategory(hoveredCategory === category ? null : category)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Visual Map */}
        <motion.div
          className="relative h-[400px] md:h-[500px] glass-panel border border-white/10 rounded-2xl overflow-hidden"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          {/* SVG Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {connections.map((conn, i) => {
              const from = getNodeById(conn.from);
              const to = getNodeById(conn.to);
              if (!from || !to) return null;
              
              const isHighlighted = 
                !hoveredCategory || 
                from.category === hoveredCategory || 
                to.category === hoveredCategory;
              
              return (
                <motion.line
                  key={i}
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke={isHighlighted ? 'hsl(var(--primary))' : 'hsl(var(--muted))'}
                  strokeWidth={isHighlighted ? 2 : 1}
                  strokeOpacity={isHighlighted ? 0.5 : 0.2}
                  strokeDasharray={isHighlighted ? '0' : '5,5'}
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                />
              );
            })}
          </svg>

          {/* Tech Nodes */}
          {techNodes.map((node, index) => {
            const isHighlighted = !hoveredCategory || node.category === hoveredCategory;
            
            return (
              <motion.div
                key={node.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { 
                  opacity: isHighlighted ? 1 : 0.3, 
                  scale: isHighlighted ? 1 : 0.8 
                } : {}}
                transition={{ delay: 0.3 + index * 0.05 }}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
              >
                <motion.div
                  className="relative cursor-pointer"
                  whileHover={{ scale: 1.2 }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    y: { duration: 2 + index * 0.2, repeat: Infinity, ease: 'easeInOut' }
                  }}
                >
                  <motion.div
                    className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center"
                    animate={{
                      boxShadow: activeNode === node.id 
                        ? `0 0 30px ${node.color}60`
                        : `0 0 10px ${node.color}20`,
                    }}
                  >
                    <node.icon className="w-7 h-7 md:w-8 md:h-8" style={{ color: node.color }} />
                  </motion.div>
                  
                  {/* Label */}
                  <motion.div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap"
                    animate={{ opacity: activeNode === node.id ? 1 : 0.7 }}
                  >
                    <p className="text-xs font-medium text-foreground">{node.name}</p>
                    <p className="text-[10px] text-muted-foreground text-center">{node.category}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackMap;
