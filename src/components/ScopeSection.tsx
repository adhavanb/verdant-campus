import { motion } from "framer-motion";
import { Sprout, Leaf, Wheat, TreeDeciduous, Tractor, FlaskConical } from "lucide-react";
import { useEffect, useState } from "react";

import { homeData } from "@/data/homeData";
import { API_BASE_URL } from "@/config";

const ICONS = [Sprout, Leaf, Wheat, TreeDeciduous, Tractor, FlaskConical];

const DEFAULT_ITEMS = homeData.careerScope.map(text => ({ text }));

const offsets = [0, 24, 0, 24];

interface ScopeSectionProps {
  items?: Array<{ text: string }>;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

const ScopeSection = ({ 
  items: propItems, 
  eyebrow: propEyebrow, 
  title: propTitle, 
  subtitle: propSubtitle 
}: ScopeSectionProps) => {
  const [liveItems, setLiveItems] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(data => {
        if (data.careerScope) {
           setLiveItems(data.careerScope.map((text: string) => ({ text })));
        } else if (data.career) {
           setLiveItems(data.career.map((c: any) => ({ text: c.title })));
        }
      });
  }, []);

  const items = liveItems.length > 0 ? liveItems : (propItems && propItems.length > 0 ? propItems : DEFAULT_ITEMS);
  const eyebrow = propEyebrow || "Career Opportunities";
  const title = propTitle || "Your Scope After Graduation";
  const subtitle = propSubtitle || "Diverse career pathways across government, private, and entrepreneurial sectors.";

  return (
    <section
      id="scope"
      className="relative py-16 md:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, hsl(140 35% 96%) 0%, hsl(150 30% 90%) 50%, hsl(140 35% 96%) 100%)",
      }}
    >
      {/* Floating blur shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -40, 0], x: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-80 h-80 rounded-full bg-secondary/25 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent/25 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-primary/10 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-accent font-heading font-semibold text-xs tracking-[0.2em] uppercase mb-2">
            {eyebrow}
          </p>
          <h2 className="font-heading font-bold text-xl sm:text-2xl md:text-5xl text-foreground mb-3">
            {title.includes("Scope") ? (
              <>
                {title.split("Scope")[0]} <span className="text-gradient-green">Scope</span> {title.split("Scope")[1]}
              </>
            ) : title}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            const colOffset = typeof window !== 'undefined' && window.innerWidth >= 1024 ? offsets[i % 4] : 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: colOffset, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1, type: "spring", bounce: 0.3 }}
                whileHover={{ scale: 1.05, y: colOffset - 6 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3 + (i % 3) * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1,
                  }}
                  className="relative h-full rounded-2xl md:rounded-[2rem] p-4 md:p-8 bg-card/80 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] hover:border-secondary/50 transition-all overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 to-accent/0 group-hover:from-secondary/15 group-hover:to-accent/10 transition-all duration-500" />
                  <div className={`relative flex items-center md:items-start md:flex-col gap-4 ${i % 2 === 1 ? 'flex-row-reverse text-right md:flex-row md:text-left' : 'flex-row'}`}>
                    <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl md:rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-md group-hover:shadow-secondary/50 transition-shadow">
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-secondary-foreground" />
                    </div>
                    <p className="text-xs md:text-sm font-medium text-foreground leading-relaxed flex-1">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ScopeSection;
