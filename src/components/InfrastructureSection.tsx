import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import f1 from "../assets/facility-1.jpg";
import f2 from "../assets/facility-2.jpg";
import f3 from "../assets/facility-3.jpg";
import f4 from "../assets/facility-4.jpg";
import f5 from "../assets/facility-5.jpg";
import f6 from "../assets/facility-6.jpg";
const LOCAL_IMAGES = [f1, f2, f3, f4, f5, f6];

const DEFAULT_FACILITIES = [
  { title: "Research Farms", desc: "100+ acres of experimental fields" },
  { title: "Modern Laboratories", desc: "State-of-the-art research equipment" },
  { title: "Central Library", desc: "50,000+ volumes and digital resources" },
  { title: "Sports Complex", desc: "Indoor and outdoor sports facilities" },
  { title: "Hostel Facilities", desc: "Comfortable accommodation for students" },
  { title: "Transport", desc: "1000+ seating capacity event hall" },
];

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
  const facilities = propItems && propItems.length > 0 ? propItems : DEFAULT_FACILITIES;
  const eyebrow = propEyebrow || "World-Class Facilities";
  const title = propTitle || "Our Infrastructure";

  return (
  <section id="infrastructure" className="py-24" style={{ background: "var(--gradient-section)" }}>
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            {eyebrow}
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground">
            {title.includes("Infrastructure") ? (
              <>
                {title.split("Infrastructure")[0]} <span className="text-gradient-green">Infrastructure</span>
              </>
            ) : title}
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -5 }}
              className="relative rounded-xl overflow-hidden group cursor-pointer h-72"
            >
              <img
                src={LOCAL_IMAGES[i % LOCAL_IMAGES.length]}
                alt={item.title}
                loading="lazy"
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-heading font-bold text-xl mb-1" style={{ color: "hsl(0,0%,100%)" }}>
                  {item.title}
                </h3>
                <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: "hsla(0,0%,100%,0.8)" }}>
                  {item.desc}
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
