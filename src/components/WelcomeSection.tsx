import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import img1 from "@/assets/new1.jpg";
import img2 from "@/assets/new2.jpg";
import img3 from "@/assets/new3.jpg";
import { homeData } from "@/data/homeData";
import { API_BASE_URL, getFullUrl } from "@/config";
import { useEffect, useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

interface WelcomeSectionProps {
  content?: {
    eyebrow?: string;
    title?: string;
    paragraph1?: string;
    paragraph2?: string;
    statValue?: string;
    image1?: string;
    image2?: string;
    image3?: string;
  };
}

const WelcomeSection = ({ content }: WelcomeSectionProps) => {
  const [liveData, setLiveData] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(data => setLiveData(data.welcome));
  }, []);

  const eyebrow = liveData?.title || content?.eyebrow || homeData.welcome.title;
  const title = liveData?.subtitle || content?.title || homeData.welcome.subtitle;
  const p1 = liveData?.content1 || content?.paragraph1 || homeData.welcome.content1;
  const p2 = (liveData ? (liveData.content2 + " " + liveData.content3) : (content?.paragraph2 || homeData.welcome.content1));
  const stat = content?.statValue || "25+";
  
  const finalImg1 = liveData?.image_url || content?.image1 || img1;
  const finalImg2 = liveData?.image_url2 || content?.image2 || img2;
  const finalImg3 = liveData?.image_url3 || content?.image3 || img3;

  return (
    <section className="relative py-12 md:py-28 overflow-hidden bg-background">
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          {/* LEFT — Layered images */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="md:col-span-6 relative h-[480px] md:h-[580px]"
          >
            {/* Main large image */}
            <motion.div
              variants={fadeUp}
              custom={0}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="absolute top-0 left-0 w-full h-[60%] md:w-[78%] md:h-[78%] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img src={getFullUrl(finalImg1)} alt="Campus fields" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-transparent" />
            </motion.div>

            {/* Floating small image — bottom right */}
            <motion.div
              variants={fadeUp}
              custom={2}
              whileHover={{ scale: 1.06, rotate: -1 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              className="absolute bottom-0 right-0 w-[48%] h-[35%] md:w-[55%] md:h-[48%] rounded-3xl overflow-hidden shadow-2xl border-4 border-background"
            >
              <img src={getFullUrl(finalImg2)} alt="Research lab" className="w-full h-full object-cover" />
            </motion.div>

            {/* Floating small image — top right */}
            <motion.div
              variants={fadeUp}
              custom={3}
              whileHover={{ scale: 1.08, rotate: 2 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              className="absolute bottom-0 left-0 w-[48%] h-[35%] md:w-[38%] md:h-[34%] rounded-2xl overflow-hidden shadow-xl border-4 border-background"
            >
              <img src={getFullUrl(finalImg3)} alt="Students" className="w-full h-full object-cover" />
            </motion.div>

            {/* Decorative floating dot */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 left-8 h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-accent/90 shadow-xl flex items-center justify-center"
            >
              <span className="font-heading font-bold text-xl md:text-2xl text-accent-foreground">{stat}</span>
            </motion.div>
          </motion.div>

          {/* RIGHT — Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="md:col-span-6 md:pl-6 text-center md:text-left mt-4 md:mt-0"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-accent font-heading font-semibold text-xs tracking-[0.25em] uppercase mb-3 md:mb-4"
            >
              {eyebrow}
            </motion.p>

            <motion.h2
              variants={fadeUp}
              custom={1}
              className="font-heading font-black text-xl sm:text-3xl md:text-5xl lg:text-6xl text-foreground mb-3 md:mb-8 leading-[1.2] md:leading-[1.15] tracking-tight drop-shadow-sm"
            >
              {title.includes("Agricultural Science") ? (
                <>
                  {title.split("Agricultural Science")[0]}
                  <span className="text-gradient-green"> Agricultural Science</span>
                </>
              ) : title}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-muted-foreground text-[14px] md:text-xl leading-relaxed mb-3 md:mb-6"
            >
              {p1}
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={3}
              className="text-muted-foreground text-[13px] md:text-base leading-relaxed mb-6 md:mb-12"
            >
              {p2}
            </motion.p>

            <motion.div variants={fadeUp} custom={4}>
              <motion.a
                href="#academics"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group inline-flex items-center justify-center w-full sm:w-auto gap-3 px-8 py-4 md:py-5 rounded-2xl
                           bg-gradient-to-r from-secondary to-primary text-primary-foreground
                           font-heading font-bold text-[15px] md:text-[17px] shadow-xl
                           hover:shadow-[0_20px_40px_-10px_hsl(var(--secondary)/0.6)]
                           transition-all"
              >
                Learn More
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5 transition-transform group-hover:translate-x-1.5" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
