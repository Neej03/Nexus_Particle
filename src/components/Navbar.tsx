import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40 px-12 py-8"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter">NEXUS</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#showcase" className="hover:text-white transition-colors">Showcase</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
        </nav>

        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-modal'))}
          className="px-6 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md text-sm hover:bg-white/10 transition-all cursor-pointer"
        >
          Get Started
        </button>
      </div>
    </motion.header>
  );
}
