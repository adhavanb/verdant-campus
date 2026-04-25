import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const newsItems = [
  {
    title: "Annual Agricultural Research Symposium 2025",
    date: "March 20, 2025",
    description: "Join leading researchers and scientists for our annual symposium on sustainable agriculture practices.",
    category: "Event",
  },
  {
    title: "New Biotechnology Lab Inaugurated",
    date: "February 15, 2025",
    description: "State-of-the-art biotechnology research laboratory equipped with advanced gene-editing facilities.",
    category: "News",
  },
  {
    title: "Campus Placement: 95% Students Placed",
    date: "January 28, 2025",
    description: "Record-breaking placement season with top agri-tech companies visiting our campus.",
    category: "Achievement",
  },
  {
    title: "International Collaboration with Netherlands",
    date: "January 10, 2025",
    description: "MOU signed with Wageningen University for joint research on precision agriculture.",
    category: "News",
  },
  {
    title: "Farmers' Field Day 2025",
    date: "December 12, 2024",
    description: "Hands-on demonstrations of new crop varieties and sustainable farming techniques for local farmers.",
    category: "Event",
  },
  {
    title: "Best Agri-University Award",
    date: "November 5, 2024",
    description: "Recognized as one of India's top agricultural institutions for research excellence and innovation.",
    category: "Achievement",
  },
];

const categoryColors: Record<string, string> = {
  Event: "bg-secondary/20 text-secondary border-secondary/30",
  News: "bg-accent/20 text-accent-foreground border-accent/30",
  Achievement: "bg-primary/20 text-primary-foreground border-primary/30",
};

const NewsSection = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Dynamic background gradient based on vertical scroll
  const bgGradient = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(140 40% 95%) 100%)",
      "linear-gradient(180deg, hsl(140 40% 95%) 0%, hsl(150 35% 88%) 100%)",
      "linear-gradient(180deg, hsl(150 35% 88%) 0%, hsl(var(--background)) 100%)",
    ],
  );

  const scrollBy = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <motion.section
      ref={sectionRef}
      id="news-events"
      className="relative py-24 overflow-hidden"
      style={{ background: bgGradient }}
    >
      {/* Floating blur shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-secondary/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 -right-20 w-[28rem] h-[28rem] rounded-full bg-accent/20 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Stay Updated
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground">
            News & <span className="text-gradient-green">Events</span>
          </h2>
        </motion.div>

        {/* Arrow controls */}
        <div className="flex justify-end gap-3 mb-6 max-w-7xl mx-auto px-2">
          <button
            onClick={() => scrollBy("left")}
            aria-label="Scroll left"
            className="w-11 h-11 rounded-full bg-card/60 backdrop-blur-md border border-border hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all flex items-center justify-center shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollBy("right")}
            aria-label="Scroll right"
            className="w-11 h-11 rounded-full bg-card/60 backdrop-blur-md border border-border hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all flex items-center justify-center shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Horizontal scroller */}
        <div
          ref={scrollerRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 px-2 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {newsItems.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -10, scale: 1.04 }}
              className="snap-start shrink-0 w-[85vw] sm:w-[380px] rounded-3xl p-6 flex flex-col bg-card/70 backdrop-blur-xl border border-white/40 shadow-lg hover:shadow-2xl hover:border-secondary/40 transition-shadow cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 via-transparent to-accent/0 group-hover:from-secondary/10 group-hover:to-accent/10 transition-all duration-500" />
              <div className="relative flex items-center justify-between mb-4">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[item.category]}`}
                >
                  {item.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </div>
              </div>
              <h3 className="relative font-heading font-semibold text-lg text-foreground mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="relative text-sm text-muted-foreground flex-1 mb-4 leading-relaxed">
                {item.description}
              </p>
              <div className="relative flex items-center gap-1 text-sm text-secondary font-medium group/link">
                Read More{" "}
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default NewsSection;
