import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { Sprout, FlaskConical, Bug, TreePine, Users } from "lucide-react";

const departments = [
  { icon: Sprout, name: "Crop Management", desc: "Crop production, soil management, and sustainable farming techniques" },
  { icon: FlaskConical, name: "Crop Improvement", desc: "Genetic engineering, plant breeding, and crop variety development" },
  { icon: Bug, name: "Crop Protection", desc: "Insect science, pest management, and biological control" },
  { icon: TreePine, name: "Horticulture", desc: "Fruit crops, floriculture, and landscape architecture" },
  { icon: Users, name: "Social Science", desc: "Agricultural economics, extension education, and rural development" },
];

const DepartmentsSection = () => (
  <section id="departments" className="py-24 gradient-hero relative">
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(122 39% 49% / 0.3), transparent 50%), radial-gradient(circle at 80% 20%, hsl(48 100% 50% / 0.2), transparent 50%)" }} />
    <div className="container mx-auto px-4 relative z-10">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Our Departments
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4" style={{ color: "hsl(0,0%,100%)" }}>
            Centers of <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-lg" style={{ color: "hsla(0,0%,100%,0.7)" }}>
            JKKMCAS will provide excellent educational opportunities that are responsive to the needs of the society and help students meet economic goals.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept, i) => (
          <ScrollReveal key={dept.name} delay={i * 0.08}>
            <motion.div
              whileHover={{ scale: 1.03, rotateY: 3, rotateX: -2 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="glass-dark rounded-xl p-8 cursor-pointer group hover-glow-green"
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
              <div className="w-16 h-16 rounded-xl gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <dept.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3" style={{ color: "hsl(0,0%,100%)" }}>
                {dept.name}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                {dept.desc}
              </p>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default DepartmentsSection;
