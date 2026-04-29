import { motion } from "motion/react";
import { Activity, Terminal } from "lucide-react";

export default function Showcase() {
  return (
    <section id="showcase" className="py-32 relative z-10 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left side text items */}
        <div className="lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-neon-purple mb-6">
              <Terminal className="w-3 h-3" />
              SYSTEM UI
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Beautifully complex. <br/>
              <span className="text-gray-500">Effortlessly simple.</span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-8 max-w-lg">
              Integrate the particle engine directly into your dashboard layers.
              The system automatically adapts its density and interaction model
              based on the surrounding DOM elements.
            </p>
            
            <ul className="space-y-4">
              {['Auto-adjusting density', 'Reacts to DOM mutations', 'Hardware accelerated'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right side mock UI (Recipe 1 inspired: Technical Dashboard) */}
        <div className="lg:w-1/2 w-full">
          <motion.div
            initial={{ opacity: 0, rotateY: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.3 }}
            style={{ perspective: 1000 }}
            className="relative"
          >
            {/* Glow behind dashboard */}
            <div className="absolute -inset-10 bg-neon-cyan/20 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="w-full bg-white/[0.03] backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl relative p-6">
              
              {/* Fake Window Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="font-mono text-xs text-gray-500 flex items-center gap-2">
                  <Activity className="w-3 h-3 text-neon-cyan" />
                  NODE_CLUSTER_STATUS
                </div>
              </div>

              {/* Data Grid */}
              <div className="space-y-1">
                {/* Headers */}
                <div className="grid grid-cols-4 px-4 py-2 font-serif italic text-[11px] uppercase tracking-wider text-gray-500">
                  <div>ID</div>
                  <div>Vector</div>
                  <div>Velocity</div>
                  <div className="text-right">Status</div>
                </div>
                
                {/* Rows */}
                {[
                  { id: '0x1F2', vec: '128.4, 64.2', vel: '+0.54', status: 'ACTIVE', color: 'text-neon-cyan' },
                  { id: '0x1F3', vec: '94.1, 12.8', vel: '-0.12', status: 'SYNCING', color: 'text-neon-purple' },
                  { id: '0x1F4', vec: '12.0, 88.5', vel: '+1.20', status: 'ACTIVE', color: 'text-neon-cyan' },
                  { id: '0x1F5', vec: '256.2, 4.1', vel: '-0.88', status: 'IDLE', color: 'text-gray-500' },
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-4 px-4 py-3 border-b border-white/5 hover:bg-white-[0.02] cursor-pointer transition-colors text-sm items-center rounded-lg">
                    <div className="font-mono text-gray-400">{row.id}</div>
                    <div className="font-mono text-gray-300">{row.vec}</div>
                    <div className="font-mono text-gray-300">{row.vel}</div>
                    <div className={`font-mono text-xs text-right ${row.color}`}>{row.status}</div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
