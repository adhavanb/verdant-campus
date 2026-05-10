import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import f1 from "../assets/facility-1.jpg";
import f2 from "../assets/facility-2.jpg";
import f3 from "../assets/facility-3.jpg";
import f4 from "../assets/facility-4.jpg";
import f5 from "../assets/facility-5.jpg";
import f6 from "../assets/facility-6.jpg";
import { homeData } from "@/data/homeData";
import { useEffect, useState } from "react";
import { API_BASE_URL, getFullUrl } from "@/config";

const LOCAL_IMAGES = [f1, f2, f3, f4, f5, f6];

const DEFAULT_FACILITIES = homeData.infrastructure;

interface InfrastructureSectionProps {
  items?: Array<{ title: string; desc: string }>;
  eyebrow?: string;
  title?: string;
}

const InfrastructureSection = ({ 
  items: propItems,
  eyebrow: propEyebrow,
  title: propTitle
}: InfrastructureSectionProps) => {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(data => setItems(data.infra || []));
  }, []);

  const facilities = items.length > 0 ? items : (propItems && propItems.length > 0 ? propItems : DEFAULT_FACILITIES);
  const eyebrow = propEyebrow || "World-Class Facilities";
  const title = propTitle || "Our Infrastructure";

  return (
  <section id="infrastructure" className="py-8 md:py-24" style={{ background: "var(--gradient-section)" }}>
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-accent font-heading font-semibold text-xs tracking-[0.2em] uppercase mb-2">
            {eyebrow}
          </p>
          <h2 className="font-heading font-bold text-xl sm:text-2xl md:text-5xl text-foreground">
            {title.includes("Infrastructure") ? (
              <>
                {title.split("Infrastructure")[0]} <span className="text-gradient-green">Infrastructure</span>
              </>
            ) : title}
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {facilities.map((item, i) => (
          <ScrollReveal key={item.title || item.id} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="relative rounded-2xl md:rounded-[2rem] overflow-hidden group cursor-pointer h-44 md:h-72 shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.15)] transition-all bg-slate-100"
            >
              <img
                src={item.image_url ? getFullUrl(item.image_url) : LOCAL_IMAGES[i % LOCAL_IMAGES.length]}
                alt={item.title}
                loading="lazy"
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5 translate-y-2 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-heading font-black text-sm md:text-xl mb-1 drop-shadow-md" style={{ color: "hsl(0,0%,100%)" }}>
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-sm line-clamp-2 md:line-clamp-none" style={{ color: "hsla(0,0%,100%,0.9)" }}>
                  {item.description || item.desc}
                </p>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
  );
};

export default InfrastructureSection;
