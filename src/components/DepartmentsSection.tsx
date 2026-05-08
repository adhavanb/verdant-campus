import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { departmentsData } from "@/data/departmentsData";

const LOCAL_IMAGES: Record<string, string> = {
  "Crop Management": deptCrop,
  "Crop Improvement": deptBreeding,
  "Crop Protection": deptPest,
  "Horticulture": deptHorti,
  "Social Science": deptSocial,
  "Research Lab": deptLab,
};

const DEFAULT_DEPTS = ["Crop Management", "Crop Improvement", "Crop Protection", "Horticulture", "Social Science", "Research Lab"];

interface DepartmentsSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

const DepartmentsSection = ({ 
  eyebrow: propEyebrow, 
  title: propTitle, 
  subtitle: propSubtitle 
}: DepartmentsSectionProps) => {
  const eyebrow = propEyebrow || "Our Departments";
  const title = propTitle || "Centers of Excellence";
  const subtitle = propSubtitle || "Six interconnected pillars driving innovation in agricultural sciences.";

  const getImg = (slug: string) => {
    return departmentsData[slug]?.cover || "/dept-crop.jpg";
  };

  const departments = Object.entries(departmentsData).map(([slug, d]) => ({
    name: d.name,
    image: getImg(slug),
    slug
  }));
  const [hovered, setHovered] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [size, setSize] = useState({ orbit: 160, item: 160 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      if (w < 768) {
        setSize({ orbit: 220, item: 150 });
      } else if (w < 1280) {
        setSize({ orbit: 340, item: 240 });
      } else {
        setSize({ orbit: 420, item: 290 });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      id="departments"
      className="relative py-24 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, hsl(122 45% 12%) 0%, hsl(153, 82%, 22%) 60%, hsl(0 0% 3%) 100%)",
      }}
    >
      {/* Floating blur shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: "hsl(122 60% 40%)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{ background: "hsl(48 100% 50%)" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.3em] uppercase mb-3">
            {eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4 text-white">
            {title.includes("Excellence") ? (
              <>
                {title.split("Excellence")[0]} <span className="text-gradient-gold">Excellence</span>
              </>
            ) : title}
          </h2>
          <p className="text-lg text-white/70">
            {subtitle}
          </p>
        </motion.div>

        {/* Mobile: horizontal scroll */}
        {isMobile ? (
          <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory -mx-4 px-4 scrollbar-hide">
            {departments.map((d, i) => (
              <Link
                to={`/academics/departments/${d.slug}`}
                key={d.name}
                className="snap-center shrink-0 w-44"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="relative aspect-square rounded-full overflow-hidden ring-2 ring-white/10 shadow-2xl">
                    <img src={d.image} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="mt-3 mx-auto bg-white rounded-full px-4 py-1.5 shadow-lg w-fit">
                    <p className="text-[12px] font-heading font-semibold text-foreground whitespace-nowrap">{d.name}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        ) : (
          /* Desktop: orbit */
          <div
            className="relative mx-auto flex items-center justify-center"
            style={{ width: (size.orbit + size.item) * 2, height: (size.orbit + size.item) * 2, maxWidth: "100%" }}
          >
            {/* Orbit rings */}
            <div className="absolute rounded-full border border-white/10"
              style={{ width: size.orbit * 2, height: size.orbit * 2 }} />
            <div className="absolute rounded-full border border-dashed border-accent/20"
              style={{ width: size.orbit * 2 + 40, height: size.orbit * 2 + 40 }} />

            {/* Center radial glow */}
            <div
              className="absolute rounded-full blur-2xl"
              style={{
                width: size.orbit,
                height: size.orbit,
                background: "radial-gradient(circle, hsl(122 60% 40% / 0.4) 0%, transparent 70%)",
              }}
            />

            {/* Center node */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="absolute z-20 rounded-full flex items-center justify-center text-center shadow-2xl"
              style={{
                width: size.item * 0.65,
                height: size.item * 0.65,
                background: "radial-gradient(circle, hsl(122 50% 25%) 0%, hsl(140 60% 12%) 100%)",
                boxShadow: "0 0 60px hsl(48 100% 50% / 0.3), inset 0 0 40px hsl(122 60% 30% / 0.5)",
              }}
            >
              <div className="px-4">
                <p className="text-accent text-[10px] font-heading tracking-[0.2em] uppercase mb-1">JKKMCAS</p>
                <p className="text-white font-heading font-bold text-sm leading-tight">
                  {title.split(" ").slice(0, 2).join(" ")}<br />{title.split(" ").slice(2).join(" ")}
                </p>
              </div>
            </motion.div>

            {/* Rotating orbit container */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: hovered !== null ? 0 : 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {departments.map((d, i) => {
                const angle = (i / departments.length) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * size.orbit;
                const y = Math.sin(angle) * size.orbit;
                const isHover = hovered === i;
                return (
                  <Link
                    to={`/academics/departments/${d.slug}`}
                    key={d.name}
                    className="absolute top-1/2 left-1/2"
                    style={{ transform: `translate(${x}px, ${y}px)`, marginLeft: -size.item / 2, marginTop: -size.item / 2 }}
                  >
                    {/* Counter-rotate so items stay upright */}
                    <motion.div
                      animate={{ rotate: hovered !== null ? 0 : -360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                      className="relative cursor-pointer group"
                      style={{ width: size.item, height: size.item }}
                    >
                      <motion.div
                        animate={{ scale: isHover ? 1.1 : 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className={`relative w-full h-full rounded-full overflow-hidden ring-2 transition-all ${isHover ? "ring-accent" : "ring-white/20"}`}
                        style={{
                          boxShadow: isHover
                            ? "0 0 40px hsl(48 100% 50% / 0.6), 0 0 80px hsl(122 60% 40% / 0.4)"
                            : "0 8px 24px hsl(0 0% 0% / 0.5)",
                        }}
                      >
                        <img
                          src={d.image}
                          alt={d.name}
                          className="w-full h-full object-cover transition-all duration-300"
                          style={{ filter: isHover ? "brightness(1.15)" : "brightness(0.95)" }}
                          loading="lazy"
                        />
                      </motion.div>

                      {/* Label pill */}
                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className={`absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-white rounded-full px-3 py-1 shadow-lg whitespace-nowrap transition-all ${isHover ? "shadow-[0_0_20px_hsl(48_100%_50%/0.5)]" : ""}`}
                      >
                        <p className="text-[11px] font-heading font-semibold text-foreground">
                          {d.name}
                        </p>
                      </motion.div>
                    </motion.div>
                  </Link>
                );
              })}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DepartmentsSection;