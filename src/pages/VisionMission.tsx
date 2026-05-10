import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Target, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";
import { API_BASE_URL, getFullUrl } from "@/config";

import heroImg from "@/assets/page-academics.jpg"; // Using a generic fallback

import vm1 from "@/assets/vm-1.jpg";
import vm2 from "@/assets/vm-2.jpg";
import vm3 from "@/assets/vm-3.jpg";

const DEFAULT_PILLARS = [
  {
    icon: Eye,
    title: "Vision",
    text: "JKKMCAS is committed to fostering lifelong learning by promoting intellectual growth, aesthetic appreciation, and strong character development among students. The institution adopts a comprehensive approach, integrating theoretical knowledge with practical field experience across all disciplines of agricultural sciences. It aims to provide quality education that equips students to address economic, social, and environmental challenges, and to contribute effectively to the advancement of the farming community.",
  },
  {
    icon: Target,
    title: "Mission",
    text: "JKKMCAS aims at fostering intellect, attitude, creativity and skill based agricultural professionals to be capable of undertaking agricultural and rural development, academic and research career to serve the farming community.",
  },
  {
    icon: Trophy,
    title: "Goals",
    text: "To strengthen human resource development in agriculture in the country. To empower the youth and attract youth towards agriculture for sustainable agriculture growth rate in the nation. To churn out competitive agricultural graduates to suit demands from various National, International, Government and Private Sectors in Agriculture. To ensure quality agricultural education on par with top ranking agricultural institutions with an aim of Enter to Learn, drink the nectar of knowledge and fly out to service.",
  },
];

const VisionMission = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(json => {
        setData(json.about);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="min-h-[70vh] flex items-center justify-center">Loading...</div>;
  }

  const pillars = [
    {
      icon: Eye,
      title: "Vision",
      text: data?.vision_content || DEFAULT_PILLARS[0].text,
    },
    {
      icon: Target,
      title: "Mission",
      text: data?.mission_content || DEFAULT_PILLARS[1].text,
    },
    {
      icon: Trophy,
      title: "Goals",
      text: data?.goals_content || DEFAULT_PILLARS[2].text,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Our Mission"
        title="Sowing knowledge. Reaping impact."
        subtitle="Committed to fostering lifelong learning and intellectual growth in agricultural sciences."
        image={heroImg}
      />

      <section className="relative py-12 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-agri-soft/40 to-background" />
        <div className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-agri-leaf/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-agri-yellow/10 blur-3xl" />

        <div className="container relative mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
                  Our Mission
                </p>
                <h2 className="font-heading font-black text-2xl sm:text-4xl lg:text-5xl xl:text-6xl text-agri-deep leading-[1.1] mb-4">
                  Sowing knowledge.
                  <br />
                  <span className="text-gradient-green">Reaping impact.</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-agri-leaf to-agri-yellow rounded-full" />
              </motion.div>

              <div className="space-y-5">
                {pillars.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.div
                      key={p.title}
                      initial={{ opacity: 0, x: -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.55, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ x: 6 }}
                      className="group relative flex gap-5 p-6 rounded-2xl bg-white/60 backdrop-blur-md border border-white/60 shadow-[0_4px_20px_rgba(5,80,40,0.05)] hover:shadow-[0_12px_40px_rgba(5,80,40,0.12)] transition-shadow duration-500"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-agri-primary to-agri-leaf flex items-center justify-center shadow-lg shadow-agri-leaf/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                          <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-lg md:text-xl text-agri-deep mb-1.5">
                          {p.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">
                          {p.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 relative h-[520px] lg:h-[640px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 left-4 lg:left-0 w-[60%] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(5,80,40,0.25)] z-10"
              >
                <img src={getFullUrl(data?.image_url || vm1)} alt="Hands holding seedlings" loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-agri-deep/30 to-transparent" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-16 right-0 w-[58%] aspect-square rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(5,80,40,0.25)] z-20"
              >
                <img src={getFullUrl(data?.image_url2 || vm2)} alt="Scientist examining crops" loading="lazy" className="w-full h-full object-cover" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-8 lg:left-12 w-[55%] aspect-[5/4] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(5,80,40,0.25)] z-30"
              >
                <img src={getFullUrl(data?.image_url3 || vm3)} alt="Aerial view of fields" loading="lazy" className="w-full h-full object-cover" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 right-4 w-24 h-24 rounded-full z-40"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--agri-yellow)), hsl(var(--agri-leaf)))",
                  boxShadow: "0 20px 60px hsl(var(--agri-leaf) / 0.45)",
                }}
                aria-hidden
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default VisionMission;
