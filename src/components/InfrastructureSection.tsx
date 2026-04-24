import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import f1 from "../assets/facility-1.jpg";
import f2 from "../assets/facility-2.jpg";
import f3 from "../assets/facility-3.jpg";
import f4 from "../assets/facility-4.jpg";
import f5 from "../assets/facility-5.jpg";
import f6 from "../assets/facility-6.jpg";
const facilities = [
  {
    image: f1,
    title: "Research Farms",
    desc: "100+ acres of experimental fields",
  },
  {
    image: f2,
    title: "Modern Laboratories",
    desc: "State-of-the-art research equipment",
  },
  {
    image: f3,
    title: "Central Library",
    desc: "50,000+ volumes and digital resources",
  },
  {
    image: f4,
    title: "Sports Complex",
    desc: "Indoor and outdoor sports facilities",
  },
  {
    image: f5,
    title: "Hostel Facilities",
    desc: "Comfortable accommodation for students",
  },
  {
    image: f6,
    title: "Auditorium",
    desc: "1000+ seating capacity event hall",
  },
];

const InfrastructureSection = () => (
  <section id="infrastructure" className="py-24" style={{ background: "var(--gradient-section)" }}>
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            World-Class Facilities
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground">
            Our <span className="text-gradient-green">Infrastructure</span>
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
                src={item.image}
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

export default InfrastructureSection;
