import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { API_BASE_URL, getFullUrl } from "@/config";

const DEFAULT_SLIDES = [
  {
    image_url: hero1,
    eyebrow: "Welcome to JKKMCAS",
    title: "Cultivating Tomorrow's",
    highlight: "Agricultural Leaders",
    subtitle: "World-class education in agriculture sciences with cutting-edge research and innovation",
  },
  {
    image_url: hero2,
    eyebrow: "Research & Innovation",
    title: "Excellence in",
    highlight: "Scientific Growth",
    subtitle: "State-of-the-art laboratories and hands-on learning experiences",
  },
  {
    image_url: hero3,
    eyebrow: "Shaping Futures",
    title: "Shaping Futures,",
    highlight: "Growing Success",
    subtitle: "Join a legacy of agricultural excellence and career-defining opportunities",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [slides, setSlides] = useState<any[]>(DEFAULT_SLIDES);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_slider_api.php`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setSlides(data);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);


  if (slides.length === 0) return null;

  const currentSlide = slides[current];

  return (
    <section id="home" className="relative w-full h-[60vh] md:h-auto md:aspect-[1919/913] overflow-hidden bg-agri-deep">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full shrink-0"
        >
          <img
            src={getFullUrl(currentSlide.image_url)}
            alt={currentSlide.title}
            className="w-full h-full object-cover animate-ken-burns"
            width={1919}
            height={913}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-agri-deep/80 via-black/40 to-black/60" />
        </motion.div>
      </AnimatePresence>

      {/* Floating leaves effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl md:text-4xl"
            style={{ left: `${(i / 12) * 100 + (Math.random() * 5 - 2.5)}%` }}
            initial={{ y: -100, rotate: 0, opacity: 0 }}
            animate={{
              y: 1200,
              rotate: 360,
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 15,
              ease: "linear",
            }}
          >
            🍃
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center md:items-start text-center md:text-left mt-0 pt-20 md:pt-0">
        <div className="container mx-auto px-6 md:px-4 relative z-10">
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
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { delay: 0.2, duration: 0.6, type: "spring", bounce: 0.4 } },
                }}
                className="font-serif italic text-agri-yellow text-xl md:text-2xl mb-2 md:mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              >
                {currentSlide.eyebrow.split(' ')[0]}
              </motion.p>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.98 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { delay: 0.4, duration: 0.8, type: "spring", bounce: 0.3 } },
                }}
                className="font-serif font-medium text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] md:leading-tight mb-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]"
                style={{ color: "hsl(0, 0%, 100%)" }}
              >
                {currentSlide.title}
              </motion.h2>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.98 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { delay: 0.55, duration: 0.8, type: "spring", bounce: 0.3 } },
                }}
                className="font-serif italic font-medium text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] md:leading-tight text-gradient-gold mb-5 md:mb-8 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]"
              >
                {currentSlide.highlight}
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.7, duration: 0.8 } },
                }}
                className="text-[14px] md:text-xl mb-8 max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                style={{ color: "hsla(0, 0%, 100%, 0.95)" }}
              >
                {currentSlide.subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide indicators - Positioned relative to the section */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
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
    </section>
  );
};

export default HeroSection;
