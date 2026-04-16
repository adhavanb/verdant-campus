import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<"circle" | "logo" | "text">("circle");

  useEffect(() => {
    const circleTimer = setTimeout(() => setPhase("logo"), 2200);
    const logoTimer = setTimeout(() => setPhase("text"), 2800);
    const exitTimer = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 4000);

    return () => {
      clearTimeout(circleTimer);
      clearTimeout(logoTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0b3d2e]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -left-1/2 h-full w-full bg-gradient-radial from-[#0f4d3a] to-transparent opacity-30" />
            <div className="absolute -bottom-1/2 -right-1/2 h-full w-full bg-gradient-radial from-[#083528] to-transparent opacity-30" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <svg
              viewBox="0 0 300 300"
              className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72"
              style={{
                filter: "drop-shadow(0 0 30px rgba(212,175,55,0.5)) drop-shadow(0 0 60px rgba(212,175,55,0.25))",
              }}
            >
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="50%" stopColor="#f5e6a3" />
                  <stop offset="100%" stopColor="#d4af37" />
                </linearGradient>
              </defs>

              <motion.circle
                cx="150"
                cy="150"
                r="120"
                fill="none"
                stroke="url(#goldGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 2, ease: "easeInOut" },
                  opacity: { duration: 0.3 },
                }}
              />

              <motion.circle
                cx="150"
                cy="150"
                r="105"
                fill="none"
                stroke="url(#goldGradient)"
                strokeWidth="1"
                strokeDasharray="6 6"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 0.6, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.5, delay: 1.8 },
                  rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                }}
              />

              <motion.image
                href="/AgriLogo.png"
                x="50"
                y="50"
                width="200"
                height="200"
                preserveAspectRatio="xMidYMid meet"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ 
                  opacity: phase === "logo" || phase === "text" ? 1 : 0, 
                  scale: phase === "logo" || phase === "text" ? 1 : 0.5 
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </svg>

            <div className="mt-10 flex flex-col items-center">
              <AnimatePresence>
                {phase === "text" && (
                  <>
                    <motion.h1
                      className="bg-gradient-to-r from-[#d4af37] via-[#f5e6a3] to-[#d4af37] bg-clip-text text-3xl font-bold tracking-[0.15em] text-transparent md:text-4xl lg:text-5xl"
                      style={{ fontFamily: "Georgia, serif" }}
                      initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      JKKMCAS
                    </motion.h1>

                    <motion.p
                      className="mt-2 text-sm font-light tracking-[0.25em] text-[#f5e6a3] md:text-base lg:text-lg"
                      style={{ fontFamily: "Georgia, serif" }}
                      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                    >
                      Agricultural Science
                    </motion.p>
                  </>
                )}
              </AnimatePresence>
            </div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "text" ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex gap-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="h-2 w-2 rounded-full bg-[#d4af37]"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [0.7, 1.3, 0.7],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.12,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          <motion.p
            className="absolute bottom-10 text-xs tracking-[0.3em] text-[#d4af37] opacity-50"
            style={{ fontFamily: "Georgia, serif" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Excellence in Education
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
