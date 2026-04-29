import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { X, Mail, Sparkles } from "lucide-react";

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setSubmitted(false);
      setEmail("");
    };
    window.addEventListener("open-modal", handleOpen);
    return () => window.removeEventListener("open-modal", handleOpen);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-md glass-panel p-8 rounded-3xl relative overflow-hidden"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/20 rounded-full blur-[80px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-neon-cyan" />
              </div>

              {!submitted ? (
                <>
                  <h3 className="text-2xl font-bold mb-2">Join the waitlist</h3>
                  <p className="text-gray-400 text-sm mb-6">
                    Get early access to the next generation of interactive particle engines.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (email) setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nexus@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/50 transition-all font-sans"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full button-glow py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                    >
                      Request Access
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", damping: 20, stiffness: 300, delay: 0.1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-neon-cyan/20 flex items-center justify-center mx-auto mb-4 border border-neon-cyan/50">
                    <Sparkles className="w-8 h-8 text-neon-cyan" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">You're on the list!</h3>
                  <p className="text-gray-400 text-sm">
                    We'll email you at <span className="text-white font-medium">{email}</span> when your invite is ready.
                  </p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="mt-8 px-6 py-2 rounded-xl button-outline font-semibold"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
