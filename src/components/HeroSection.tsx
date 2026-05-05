import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const DEFAULT_SLIDES = [
  {
    image: hero1,
    title: "Cultivating Tomorrow's",
    highlight: "Agricultural Leaders",
    subtitle: "World-class education in agriculture sciences with cutting-edge research and innovation",
  },
  {
    image: hero2,
    title: "Excellence in",
    highlight: "Research & Innovation",
    subtitle: "State-of-the-art laboratories and hands-on learning experiences",
  },
  {
    image: hero3,
    title: "Shaping Futures,",
    highlight: "Growing Success",
    subtitle: "Join a legacy of agricultural excellence and career-defining opportunities",
  },
];

interface HeroSectionProps {
  slides?: Array<{
    image: string;
    title: string;
    highlight: string;
    subtitle: string;
  }>;
}

const HeroSection = ({ slides: propSlides }: HeroSectionProps) => {
  const [current, setCurrent] = useState(0);
  const slides = propSlides && propSlides.length > 0 ? propSlides : DEFAULT_SLIDES;

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover animate-ken-burns"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
        </motion.div>
      </AnimatePresence>

      {/* Floating leaves effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            initial={{ x: Math.random() * window.innerWidth, y: -50, rotate: 0, opacity: 0.6 }}
            animate={{
              y: window.innerHeight + 50,
              x: `+=${Math.random() * 200 - 100}`,
              rotate: 360,
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear",
            }}
          >
            🌿
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="max-w-3xl"
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.2 } },
                }}
                className="text-accent font-heading font-semibold text-sm tracking-[0.3em] uppercase mb-4"
              >
                Welcome to JKKMCAS
              </motion.p>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.8 } },
                }}
                className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-2"
                style={{ color: "hsl(0, 0%, 100%)" }}
              >
                {slides[current].title}
              </motion.h2>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.8 } },
                }}
                className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight text-gradient-gold mb-6"
              >
                {slides[current].highlight}
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.8 } },
                }}
                className="text-lg md:text-xl mb-10 max-w-xl"
                style={{ color: "hsla(0, 0%, 100%, 0.85)" }}
              >
                {slides[current].subtitle}
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: 1 } },
                }}
                className="flex flex-wrap gap-4"
              >
                <button onClick={() => import("./ApplyModal").then(m => m.openApplyModal())} className="btn-gold-glow">
                  Apply Now
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === current ? "w-10 bg-accent" : "w-2 bg-primary-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
