import { motion } from "motion/react";
import ParticleBackground from "./ParticleBackground";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticleBackground />
      
      {/* Background radial gradients for atmosphere */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#22d3ee] animate-pulse" />
          NEXUS ENGINE v2.0 LIVE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-7xl font-bold tracking-tight leading-[0.9] mb-8"
        >
          Intelligence in <br className="hidden md:block" />
          <span className="text-gradient">Every Particle.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl font-light"
        >
          Build next-generation interfaces with our quantum-inspired particle engine. 
          Unleash the power of fluid dynamics and neural rendering in the browser.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 relative z-20"
        >
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-playground'))}
            className="button-glow px-8 py-4 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(6,182,212,0.3)] cursor-pointer"
          >
            Start Building
            <ChevronRight className="w-4 h-4" />
          </button>
          
          <button className="px-8 py-4 rounded-xl button-outline font-semibold">
            View Documentation
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs font-mono tracking-widest uppercase pointer-events-none"
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
