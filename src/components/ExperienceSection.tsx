import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useInView, useTransform } from "framer-motion";
import founderImg from "@/assets/founder.jpg";
import chairpersonImg from "@/assets/chairperson.jpg";
import secretaryImg from "@/assets/secretary.jpg";
import principalImg from "@/assets/principl.jpg";

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

const ExperienceSection = ({ id, children, className = "" }: SectionProps) => (
  <section
    id={id}
    className={`min-h-[80vh] w-full flex items-center justify-center py-10 px-4 md:px-10 relative overflow-hidden ${className}`}
  >
    {children}
  </section>
);

const FloatingShape = ({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-30 pointer-events-none ${className}`}
    animate={{
      y: [0, -20, 0],
      x: [0, 10, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

const DarkProfileSection = ({
  id,
  content,
  imageSrc, // This can now be a dynamic URL
  linkTo,
  tagText,
  floatingLetter,
  badgeTitle,
  badgeSubtitle,
  reverse = false,
  children,
}: {
  id: string;
  content: { name: string; role: string; message: string; image_url?: string };
  imageSrc: string; // The fallback local asset
  linkTo: string;
  tagText: string;
  floatingLetter: string;
  badgeTitle: string;
  badgeSubtitle: string;
  reverse?: boolean;
  children?: React.ReactNode;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -20]);

  // Use the database image URL if provided, otherwise fallback to the local asset
  const finalImage = content.image_url || imageSrc;

  return (
    <ExperienceSection id={id} className="relative">
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: bgY }}
        >
          <img
            src={finalImage}
            alt="Background"
            className="w-full h-[110%] object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-slate-900/70 md:from-slate-900/90 md:via-slate-900/80 md:to-slate-900/60" />
      </div>

      <div ref={ref} className="max-w-7xl w-full relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          style={{ y: textY }}
          className={reverse ? "lg:order-2" : "lg:order-1"}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-medium text-xs tracking-wide">{tagText}</span>
          </motion.div>

          <h2 className="font-heading font-bold text-lg md:text-3xl text-white mt-4 leading-[1.1]">
            {content.name}
          </h2>

          <p className="text-emerald-400 font-medium text-sm mt-1">{content.role}</p>

          <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full mt-4" />

          <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed mt-4 max-w-xl">{content.message}</p>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to={linkTo}
              className="inline-flex items-center gap-2 text-emerald-400 font-medium text-sm hover:text-emerald-300 transition-colors group"
            >
              Learn More
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>

          {/* Mobile Image */}
          <motion.div
            className="mt-8 lg:hidden rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <img src={finalImage} alt={content.name} className="w-full aspect-[4/3] object-cover object-top" />
          </motion.div>

          {children}
        </motion.div>

        <motion.div
          className={`hidden lg:block ${reverse ? "lg:order-1" : "lg:order-2"}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-blue-500/30 rounded-[2rem] blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img
                src={finalImage}
                alt={content.name}
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/20" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">{badgeSubtitle}</p>
                  </div>
                </div>
              </div>
            </div>
            <motion.div
              className={`absolute -top-4 ${reverse ? "-left-4" : "-right-4"} w-20 h-20 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl flex items-center justify-center`}
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-white font-heading font-bold">{floatingLetter}</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </ExperienceSection>
  );
};  

interface FounderSectionProps {
  content: { name: string; role: string; message: string; image_url?: string };
}

const FounderSection = ({ content }: FounderSectionProps) => {
  return (
    <DarkProfileSection
      id="founder-trustee"
      content={content}
      imageSrc={founderImg}
      linkTo="/founder-story"
      tagText="Founder & Trustee"
      floatingLetter="F"
      badgeTitle="Visionary Leadership"
      badgeSubtitle="Established in 1971"
      reverse={true}
    />
  );
};

interface ChairpersonSectionProps {
  content: { name: string; role: string; message: string; image_url?: string };
}

const ChairpersonSection = ({ content }: ChairpersonSectionProps) => {
  return (
    <DarkProfileSection
      id="chairperson-message"
      content={content}
      imageSrc={chairpersonImg}
      linkTo="/chairperson-message"
      tagText="Chairperson Message"
      floatingLetter="C"
      badgeTitle="Educational Excellence"
      badgeSubtitle="Guiding the Future"
      reverse={false}
    />
  );
};

interface SecretarySectionProps {
  content: { name: string; role: string; message: string; image_url?: string };
}

const SecretarySection = ({ content }: SecretarySectionProps) => {
  return (
    <DarkProfileSection
      id="secretary-message"
      content={content}
      imageSrc={secretaryImg}
      linkTo="/secretary-message"
      tagText="Secretary Message"
      floatingLetter="S"
      badgeTitle="Administrative Excellence"
      badgeSubtitle="Student Welfare"
      reverse={true}
    />
  );
};

interface PrincipalSectionProps {
  content: { name: string; role: string; message: string; image_url?: string };
}

const PrincipalSection = ({ content }: PrincipalSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <DarkProfileSection
      id="principal-message"
      content={content}
      imageSrc={principalImg}
      linkTo="/principal-message"
      tagText="Principal Message"
      floatingLetter="Q"
      badgeTitle="Academic Excellence"
      badgeSubtitle="Guiding since 2013"
      reverse={false}
    >

      <motion.div
        ref={ref}
        className="flex flex-wrap gap-4 mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <span className="text-emerald-400 font-heading font-bold text-lg">A+</span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">ICAR Grade</p>
            <p className="text-slate-400 text-xs">Accredited</p>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <span className="text-blue-400 font-heading font-bold text-lg">ICAR</span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">TNAU</p>
            <p className="text-slate-400 text-xs">Affiliated</p>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <span className="text-amber-400 font-heading font-bold text-lg">TNAU</span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">Affiliation</p>
            <p className="text-slate-400 text-xs">University</p>
          </div>
        </div>
      </motion.div>
    </DarkProfileSection>
  );
};

interface ExperienceSectionContainerProps {
  founder: FounderSectionProps["content"];
  chairperson: ChairpersonSectionProps["content"];
  secretary: SecretarySectionProps["content"];
  principal: PrincipalSectionProps["content"];
}

const ExperienceSectionContainer = ({
  founder,
  chairperson,
  secretary,
  principal,
}: ExperienceSectionContainerProps) => {
  return (
    <div className="relative">
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 opacity-20 pointer-events-none z-50" />

      <FounderSection content={founder} />
      <ChairpersonSection content={chairperson} />
      <SecretarySection content={secretary} />
      <PrincipalSection content={principal} />
    </div>
  );
};

export default ExperienceSectionContainer;
export { ExperienceSection, FounderSection, ChairpersonSection, SecretarySection, PrincipalSection };