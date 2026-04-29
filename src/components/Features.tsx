import { motion } from "motion/react";
import { Cpu, Zap, Network, Layers } from "lucide-react";

const features = [
  {
    icon: <Network className="w-6 h-6 text-neon-cyan" />,
    title: "Neural Pathways",
    description: "Self-organizing particle systems that mimic synaptic connections in real-time."
  },
  {
    icon: <Zap className="w-6 h-6 text-neon-purple" />,
    title: "Quantum Rendering",
    description: "Multi-threaded WebGL processing ensuring uncompromised 60fps performance."
  },
  {
    icon: <Cpu className="w-6 h-6 text-neon-blue" />,
    title: "Adaptive Logic",
    description: "Particles react intelligently to cursor velocity, mass, and user interaction states."
  },
  {
    icon: <Layers className="w-6 h-6 text-neon-cyan" />,
    title: "Infinite Parallax",
    description: "Deep pseudo-3D layers creating immersive atmospheric depth on scroll."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 relative z-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Engineered for the <span className="text-gradient">Future.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto font-light"
          >
            We've completely reimagined what's possible in the browser. 
            No heavy textures, just pure algorithmic beauty.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-panel p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
            >
              {/* Hover glow effect behind card content */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/0 to-neon-purple/0 group-hover:from-neon-cyan/10 group-hover:to-neon-purple/10 transition-colors duration-500" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
