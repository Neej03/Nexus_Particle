import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section id="about" ref={containerRef} className="py-32 relative z-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[60vh] gap-12">
        
        {/* Left massive text */}
        <div className="md:w-1/2">
          <motion.div style={{ y: y1 }}>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6">
              Beyond<br/>
              <span className="text-gray-700">Pixels.</span>
            </h2>
            <div className="h-1 w-20 bg-neon-cyan/50 mb-8" />
          </motion.div>
        </div>

        {/* Right side content */}
        <div className="md:w-1/2 relative">
          <motion.div style={{ y: y2 }} className="glass-panel p-10 rounded-3xl relative overflow-hidden">
            {/* Decorative orbit element */}
            <div className="absolute -top-20 -right-20 w-64 h-64 border border-neon-purple/20 rounded-full flex items-center justify-center">
              <div className="w-48 h-48 border border-neon-cyan/20 rounded-full" />
            </div>

            <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed relative z-10">
              Nexus was built on a simple premise: interfaces should feel alive. 
              By leveraging physics-based rendering, we transform static DOM elements 
              into breathable, interactive experiences that captivate users.
            </p>
            
            <div className="mt-12 flex items-center gap-6 relative z-10">
              <div className="flex -space-x-4">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-800 border-2 border-[#050508] flex items-center justify-center font-mono text-xs text-gray-400">
                    u{i}
                  </div>
                ))}
              </div>
              <div className="text-sm font-mono text-gray-500 uppercase tracking-widest">
                Trusted by Innovators
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
