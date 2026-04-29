import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-40 z-10 px-6 overflow-hidden">
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-neon-purple/10 rounded-full blur-[100px]" />
        <div className="absolute w-[400px] h-[400px] bg-neon-cyan/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-8"
        >
          Ready to bend <br/>
          <span className="text-gradient">reality?</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400 mb-12 font-light max-w-2xl mx-auto"
        >
          Join thousands of developers building the next generation of interactive web experiences.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-playground'))}
            className="button-glow group relative px-10 py-5 rounded-xl font-bold text-lg overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 ease-in-out" />
            <span className="relative flex items-center gap-2 text-white">
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>
        
      </div>
      
      {/* Footer bottom lines */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 py-6 px-6 text-center text-sm font-mono text-gray-600">
        &copy; {new Date().getFullYear()} NEXUS ENGINE. All rights reserved.
      </div>
    </section>
  );
}
