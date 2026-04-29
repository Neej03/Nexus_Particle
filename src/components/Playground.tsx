import { useCallback, useState } from "react";
import Particles from "react-tsparticles";
import { type Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Sparkles, Zap, Network, Code } from "lucide-react";

export default function Playground({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"nebula" | "neural" | "vortex" | "matrix">("nebula");
  const [trigger, setTrigger] = useState(0);
  const [showControls, setShowControls] = useState(true);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const getParticlesConfig = () => {
    const configs: Record<string, any> = {
      nebula: {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: { value: 160, density: { enable: true, area: 800 } },
          color: { value: ["#ff0080", "#7928ca", "#00ffff"] },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.1, max: 0.7 },
            animation: { enable: true, speed: 1.5, minimumValue: 0.1, sync: false }
          },
          size: {
            value: { min: 1, max: 5 },
            animation: { enable: true, speed: 3, minimumValue: 0.5, sync: false }
          },
          move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            random: true,
            straight: false,
            outModes: "out"
          }
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: { enable: true, mode: ["bubble", "repel"] },
            onClick: { enable: true, mode: "push" },
            resize: true
          },
          modes: {
            bubble: { distance: 200, size: 8, duration: 2, opacity: 1 },
            repel: { distance: 150, duration: 0.4 },
            push: { quantity: 12 }
          }
        }
      },
      neural: {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: { value: 120, density: { enable: true, area: 800 } },
          color: { value: ["#22d3ee", "#c084fc"] },
          links: { enable: true, color: "#60a5fa", distance: 150, opacity: 0.4, width: 1.5 },
          move: { enable: true, speed: 1.5, direction: "none", random: false, straight: false, outModes: "bounce" },
          size: { value: { min: 1, max: 3 } }
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: { enable: true, mode: ["grab", "bubble"] },
            onClick: { enable: true, mode: "push" },
            resize: true
          },
          modes: {
            grab: { distance: 250, links: { opacity: 0.8 } },
            bubble: { distance: 200, size: 5, duration: 2, opacity: 1 },
            push: { quantity: 8 }
          }
        }
      },
      vortex: {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: { value: 350, density: { enable: true, area: 800 } },
          color: { value: ["#3b82f6", "#8b5cf6", "#f43f5e"] },
          links: { enable: true, color: "#ffffff", distance: 60, opacity: 0.15, width: 1 },
          move: { enable: true, speed: 2, direction: "none", random: false, straight: false, outModes: "bounce" },
          size: { value: { min: 1, max: 3 } }
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: { enable: true, mode: "attract" },
            onClick: { enable: true, mode: "push" },
            resize: true
          },
          modes: {
            attract: { distance: 350, duration: 0.4, factor: 5 },
            push: { quantity: 15 }
          }
        }
      },
      matrix: {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: { value: 200, density: { enable: true, area: 800 } },
          color: { value: ["#10b981", "#34d399", "#a7f3d0"] },
          shape: { type: "square" },
          move: { enable: true, speed: 5, direction: "bottom", random: false, straight: true, outModes: "out" },
          size: { value: { min: 2, max: 6 } },
          opacity: { value: { min: 0.1, max: 0.9 }, animation: { enable: true, speed: 2, minimumValue: 0.1, sync: false } }
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: { enable: true, mode: "repel" },
            onClick: { enable: true, mode: "push" },
            resize: true
          },
          modes: {
            repel: { distance: 150, duration: 0.3 },
            push: { quantity: 20 }
          }
        }
      }
    };
    const config = configs[mode];
    config.fullScreen = { enable: false };
    return config;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center p-6 bg-[#050508]">
      <Particles
        id="tsparticles-playground"
        init={particlesInit}
        options={getParticlesConfig()}
        className="absolute inset-0 z-0"
      />
      
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-8 z-20 flex justify-between items-center pointer-events-none">
        <button 
          onClick={onBack}
          className="pointer-events-auto flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel text-sm font-medium hover:bg-white/10 transition-colors text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Exit Canvas
        </button>
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#22d3ee] animate-pulse" />
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Live Sandbox</span>
        </div>
      </div>

      {/* Main Center Content */}
      <div className="relative z-50 w-full max-w-4xl flex flex-col items-center flex-1 justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          {name ? (
            <motion.div
              key={`name-display-${trigger}`}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: { opacity: 1 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08 }
                },
                exit: {
                  opacity: 0, scale: 1.5, filter: "blur(20px)"
                }
              }}
              className="relative text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter mb-16 text-center break-words w-full px-4 flex flex-wrap justify-center"
            >
              <div className="relative z-50 flex flex-wrap justify-center gap-2 pointer-events-auto">
                {name.split('').map((char, i) => {
                  const seed = i * 42 + trigger * 7;
                  const rx = Math.sin(seed) * 800;
                  const ry = Math.cos(seed + 1) * 800;
                  const rr = Math.sin(seed + 2) * 360;
                  const rs = Math.abs(Math.cos(seed + 3)) * 3 + 0.5;
                  
                  return (
                    <motion.span
                      key={`${char}-${i}-${trigger}-fg`}
                      variants={{
                        hidden: { opacity: 0, x: rx, y: ry, scale: rs, filter: "blur(20px)", rotate: rr },
                        visible: { 
                          opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)", rotate: 0,
                          transition: { type: "spring", damping: 12, stiffness: 100 }
                        }
                      }}
                      whileHover={{
                        scale: 1.25,
                        y: -15,
                        rotate: (i % 2 === 0 ? 10 : -10),
                        boxShadow: "0 0 40px rgba(34,211,238,0.8), inset 0 0 20px rgba(34,211,238,0.5)",
                        borderColor: "rgba(34,211,238,1)",
                        backgroundColor: "rgba(34,211,238,0.2)",
                        transition: { type: "spring", stiffness: 400, damping: 10 }
                      }}
                      className="inline-flex items-center justify-center cursor-crosshair hover:z-20 relative w-auto min-w-[1.2em] px-2 py-1 mx-[2px] rounded-2xl border-solid border-2 border-cyan-400/30 bg-[#0A0A0E]/90 backdrop-blur-xl shadow-[0_0_15px_rgba(34,211,238,0.2)] animated-glow-text"
                      style={{
                        WebkitTextStroke: "1px rgba(34, 211, 238, 0.5)",
                        color: "white",
                        textShadow: "0 0 20px rgba(34,211,238,0.8), 0 0 40px rgba(192,132,252,0.8)"
                      }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="empty-state"
              className="h-32" 
            />
          )}
        </AnimatePresence>
      </div>

      {/* Controls Panel */}
      <div className="absolute bottom-6 w-full flex justify-center z-30 pointer-events-none">
        <AnimatePresence>
          {!showControls && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={() => setShowControls(true)}
              className="pointer-events-auto px-6 py-2 glass-panel rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all text-sm font-medium tracking-wide uppercase shadow-xl"
            >
              Show Controls
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ delay: 0.1 }}
            className="relative z-20 w-full max-w-xl glass-panel p-6 md:p-8 rounded-3xl mt-auto mb-8 shadow-2xl pointer-events-auto bg-[#0A0A0E]/80"
          >
            <div className="mb-8 relative">
              <label className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 mb-3 block">Energy Signature <span className="text-gray-500 font-normal">(Press Enter to Animate)</span></label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && name) {
                    setTrigger(t => t + 1);
                    setShowControls(false);
                  }
                }}
                placeholder="Type your name..."
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-white text-xl placeholder-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-sans"
              />
              {name && (
                <button 
                  onClick={() => setName('')}
                  className="absolute right-4 bottom-4 text-gray-500 hover:text-white px-2 py-1 text-sm font-medium transition-colors"
                >
                  clear
                </button>
              )}
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 mb-3 block">Particle Physics Model</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'nebula', label: 'Nebula', icon: <Sparkles className="w-5 h-5 mb-2" />, color: 'purple' },
                  { id: 'neural', label: 'Neural', icon: <Network className="w-5 h-5 mb-2" />, color: 'cyan' },
                  { id: 'vortex', label: 'Vortex', icon: <Zap className="w-5 h-5 mb-2" />, color: 'blue' },
                  { id: 'matrix', label: 'Matrix', icon: <Code className="w-5 h-5 mb-2" />, color: 'emerald' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id as any)}
                    className={`py-4 rounded-2xl flex flex-col items-center justify-center transition-all ${
                      mode === m.id 
                        ? 'bg-white/10 border-white/30 border text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                        : 'bg-black/20 border-white/5 border text-gray-500 hover:bg-white/5 hover:text-gray-300'
                    }`}
                  >
                    {m.icon}
                    <span className="text-xs font-mono">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
