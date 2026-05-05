import { motion } from "framer-motion";
import { Sprout, Leaf, Wheat, TreeDeciduous, Tractor, FlaskConical } from "lucide-react";

const ICONS = [Sprout, Leaf, Wheat, TreeDeciduous, Tractor, FlaskConical];

const DEFAULT_ITEMS = [
  { text: "Agriculture Officer in State Department of Agriculture (TNPSC)" },
  { text: "Agriculture Field Officer in Banking Sector (IBPS)" },
  { text: "UPSC Exams like IAS, IPS, IFS and other equivalent posts" },
  { text: "Technical Assistant & Manager in Food Corporation of India (FCI)" },
  { text: "Technical Assistant in Central & State Warehousing Corporation" },
  { text: "Young Professionals in State and Central Government" },
  { text: "JRF in State / Central Government" },
  { text: "Field Officer - Tea, Coffee, Silk, Spices, Coir, Coconut Boards" },
  { text: "Roles in Seed, Fertilizer, Drip Irrigation, Tractor, Pesticide companies" },
  { text: "Farm Manager in Tea Estates, Coffee Estates" },
  { text: "Landscaping Designer in Private Companies" },
  { text: "Agri-Clinic & Agriculture Consultancy" },
  { text: "Plant Protection Officer in Plant Quarantine, Ministry of Agriculture" },
  { text: "Entrepreneurial Agri Business" },
];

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
  const items = propItems && propItems.length > 0 ? propItems : DEFAULT_ITEMS;
  const eyebrow = propEyebrow || "Career Opportunities";
  const title = propTitle || "Your Scope After Graduation";
  const subtitle = propSubtitle || "Diverse career pathways across government, private, and entrepreneurial sectors.";

  return (
    <section
      id="scope"
      className="relative py-28 overflow-hidden"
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
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            {eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-4">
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

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            const colOffset = offsets[i % 4];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: colOffset }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: (i % 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.07, rotate: -1, y: colOffset - 6 }}
                className="group"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3.5 + (i % 4) * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.15,
                  }}
                  className="relative h-full rounded-3xl p-6 bg-card/70 backdrop-blur-xl border border-white/50 shadow-md hover:shadow-2xl hover:border-secondary/50 transition-shadow overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 to-accent/0 group-hover:from-secondary/15 group-hover:to-accent/10 transition-all duration-500" />
                  <div className="relative flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-md group-hover:shadow-secondary/50 transition-shadow">
                      <Icon className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <p className="text-sm font-medium text-foreground leading-relaxed">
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
