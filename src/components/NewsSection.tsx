import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { homeData } from "@/data/homeData";
import { API_BASE_URL } from "@/config";

const categoryColors: Record<string, string> = {
  Event: "bg-secondary/20 text-secondary border-secondary/30",
  News: "bg-accent/20 text-accent-foreground border-accent/30",
  Achievement: "bg-primary/20 text-primary-foreground border-primary/30",
};

interface NewsSectionProps { eyebrow?: string; title?: string; }

const NewsSection = ({ eyebrow: propEyebrow, title: propTitle }: NewsSectionProps) => {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(data => setItems(data.news || []));
  }, []);

  const eyebrow = propEyebrow || "Stay Updated";
  const title = propTitle || "News & Events";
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
      className="relative py-12 md:py-24 overflow-hidden"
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
            {eyebrow}
          </p>
          <h2 className="font-heading font-bold text-2xl md:text-5xl text-foreground">
            {title.includes("Events") ? (
              <>
                {title.split("Events")[0]} <span className="text-gradient-green">Events</span>
              </>
            ) : title}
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
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pt-6 pb-8 px-2 scrollbar-hide"
          style={{ scrollbarWidth: "none", overflowY: "visible" }}
        >
          {items.map((item, i) => (
            <Link
              to={`/news/${item.id}`}
              key={item.id}
              className="snap-start shrink-0"
            >
              <motion.article
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="w-[85vw] sm:w-[380px] h-full rounded-3xl p-6 flex flex-col bg-card/70 backdrop-blur-xl border border-white/40 shadow-lg hover:shadow-2xl hover:border-secondary/40 transition-shadow cursor-pointer relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 via-transparent to-accent/0 group-hover:from-secondary/10 group-hover:to-accent/10 transition-all duration-500" />
                <div className="relative flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[item.type] || categoryColors.News}`}
                  >
                    {item.type || "News"}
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
                  {item.summary}
                </p>
                <div className="relative flex items-center gap-1 text-sm text-secondary font-medium group/link">
                  Read More{" "}
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default NewsSection;
