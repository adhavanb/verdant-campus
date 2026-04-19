import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const WelcomeSection = () => (
  <section className="relative py-28 overflow-hidden" style={{ background: "var(--gradient-section)" }}>
    {/* Soft blur shapes */}
    <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl" />

    <div className="container mx-auto px-4 relative">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT — Layered images */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-span-6 relative h-[520px] md:h-[580px]"
        >
          {/* Main large image */}
          <motion.div
            variants={fadeUp}
            custom={0}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            className="absolute top-0 left-0 w-[78%] h-[78%] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img src={hero1} alt="Campus fields" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-transparent" />
          </motion.div>

          {/* Floating small image — bottom right */}
          <motion.div
            variants={fadeUp}
            custom={2}
            whileHover={{ scale: 1.06, rotate: -1 }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
            className="absolute bottom-0 right-0 w-[55%] h-[48%] rounded-3xl overflow-hidden shadow-2xl border-4 border-background"
          >
            <img src={hero2} alt="Research lab" className="w-full h-full object-cover" />
          </motion.div>

          {/* Floating small image — top right */}
          <motion.div
            variants={fadeUp}
            custom={3}
            whileHover={{ scale: 1.08, rotate: 2 }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
            className="absolute top-6 right-2 w-[38%] h-[34%] rounded-2xl overflow-hidden shadow-xl border-4 border-background"
          >
            <img src={hero3} alt="Students" className="w-full h-full object-cover" />
          </motion.div>

          {/* Decorative floating dot */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 left-8 h-20 w-20 rounded-2xl bg-accent/90 shadow-xl flex items-center justify-center"
          >
            <span className="font-heading font-bold text-2xl text-accent-foreground">25+</span>
          </motion.div>
        </motion.div>

        {/* RIGHT — Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="lg:col-span-6 lg:pl-6"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-accent font-heading font-semibold text-sm tracking-[0.25em] uppercase mb-4"
          >
            Welcome to Our Institution
          </motion.p>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-heading font-bold text-0xl md:text-5xl lg:text-0xl text-foreground mb-8 leading-[1.1] tracking-tight"
          >
            J.K.K. Munirajah College of{" "}
            <span className="text-gradient-green"> Agricultural Science</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-muted-foreground text-lg leading-relaxed mb-6"
          >
            J.K.K. Munirajah College of Agricultural Science (JKKMCAS), a part of the esteemed J.K.K.M Educational Institutions, was established in the academic year 2014–2015. The college offers a well-structured four-year B.Sc. (Agriculture) programme that integrates strong theoretical knowledge with practical learning. It is accredited by the Indian Council of Agricultural Research (ICAR), New Delhi, and affiliated to Tamil Nadu Agricultural University, Coimbatore. The institution is located at T.N. Palayam – 638 506, Gobi (Taluk), Erode (District), along the Sathyamangalam–Bhavani main road, just 13 km from Gobichettipalayam, a region known for its rich agricultural production. The campus spans 46.08 hectares (113.87 acres), providing a spacious and resourceful environment for academic excellence and research.
          </motion.p>

          <motion.p
            variants={fadeUp}
            custom={3}
            className="text-muted-foreground leading-relaxed mb-10"
          >
            JKKMCAS focuses on nurturing a diverse community of students, faculty, and staff committed to excellence. The institution promotes holistic development, encouraging innovation, leadership, and responsibility among learners. It aims to equip students with the skills required to meet modern agricultural challenges. With a strong emphasis on sustainability and real-world applications, the college ensures industry-relevant education. JKKMCAS continues to strive towards shaping future professionals who contribute meaningfully to society and the agricultural sector.
          </motion.p>

          <motion.div variants={fadeUp} custom={4}>
            <motion.a
              href="#academics"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full
                         bg-gradient-to-r from-secondary to-primary text-primary-foreground
                         font-heading font-semibold shadow-lg
                         hover:shadow-[0_20px_40px_-10px_hsl(var(--secondary)/0.5)]
                         transition-shadow"
            >
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default WelcomeSection;
