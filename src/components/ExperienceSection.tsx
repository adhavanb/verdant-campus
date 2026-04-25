import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useInView, useTransform } from "framer-motion";
import founderImg from "@/assets/founder.jpg";
import chairpersonImg from "@/assets/chairperson.jpg";
import secretaryImg from "@/assets/secretary.jpg";
import principalImg from "@/assets/principal.jpg";

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

const ExperienceSection = ({ id, children, className = "" }: SectionProps) => (
  <section
    id={id}
    className={`min-h-[80vh] w-full flex items-center justify-center py-20 px-4 md:px-10 relative overflow-hidden ${className}`}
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

const GlowAccent = ({ className }: { className?: string }) => (
  <div
    className={`absolute rounded-full bg-gradient-to-r from-emerald-400/20 via-green-300/10 to-teal-400/20 blur-3xl pointer-events-none ${className}`}
  />
);

interface FounderSectionProps {
  content: {
    name: string;
    role: string;
    message: string;
  };
}

const FounderSection = ({ content }: FounderSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageX = useTransform(scrollYProgress, [0, 1], [-100, 50]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 1, 1]);

  return (
    <ExperienceSection id="founder-trustee" className="bg-gradient-to-br from-slate-50 via-white to-green-50/30">
      <FloatingShape className="w-96 h-96 -top-20 -left-20 bg-emerald-200/40" delay={0} />
      <GlowAccent className="w-[500px] h-[500px] top-1/2 -left-32" />

      <div ref={ref} className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          className="relative order-2 lg:order-1"
          initial={{ opacity: 0, x: -100 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ x: imageX, opacity: imageOpacity }}
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-600 rounded-[2.5rem] blur-xl opacity-30 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-emerald-500/20">
              <motion.img
                src={founderImg}
                alt={content.name}
                className="w-full h-[400px] lg:h-[500px] object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl flex items-center justify-center">
              <span className="text-white font-heading font-bold text-xl">JKK</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="order-1 lg:order-2 space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-700 font-medium text-sm tracking-wide">Founder & Trustee</span>
          </motion.div>

          <h2 className="font-heading font-bold text-2xl lg:text-4xl text-slate-900 leading-[1.1]">
            {content.name}
          </h2>

          <p className="text-emerald-600 font-medium text-lg">{content.role}</p>

          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full" />

          <p className="text-slate-600 text-lg leading-relaxed max-w-xl">{content.message}</p>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to="/founder-story"
              className="inline-flex items-center gap-2 text-emerald-600 font-medium hover:text-emerald-700 transition-colors group"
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

          <div className="pt-4">
            <motion.div
              className="flex items-center gap-4 text-slate-500 text-sm"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Est. 2013
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span>Visionary Leadership</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </ExperienceSection>
  );
};

interface ChairpersonSectionProps {
  content: {
    name: string;
    role: string;
    message: string;
  };
}

const ChairpersonSection = ({ content }: ChairpersonSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageX = useTransform(scrollYProgress, [0, 1], [100, -50]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 1, 1]);

  const messageLines = content.message.split(". ").filter(Boolean);

  return (
    <ExperienceSection id="chairperson-message" className="bg-gradient-to-bl from-white via-slate-50 to-emerald-50/20">
      <FloatingShape className="w-80 h-80 top-20 -right-20 bg-green-200/40" delay={1} />
      <GlowAccent className="w-[400px] h-[400px] bottom-1/3 -right-32" />

      <div ref={ref} className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          className="order-1 space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-amber-700 font-medium text-sm tracking-wide">Chairperson Message</span>
          </motion.div>

          <h2 className="font-heading font-bold text-2xl lg:text-4xl text-slate-900 leading-[1.1]">
            {content.name}
          </h2>

          <p className="text-amber-600 font-medium text-lg">{content.role}</p>

          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />

          <div className="space-y-4">
            {messageLines.map((line, i) => (
              <motion.p
                key={i}
                className="text-slate-600 text-lg leading-relaxed max-w-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}
              >
                {line.endsWith(".") ? line : line + "."}
              </motion.p>
            ))}
          </div>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to="/chairperson-message"
              className="inline-flex items-center gap-2 text-amber-600 font-medium hover:text-amber-700 transition-colors group"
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
        </motion.div>

        <motion.div
          className="order-2 relative"
          initial={{ opacity: 0, x: 100 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ x: imageX, opacity: imageOpacity }}
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-amber-500/10">
              <motion.img
                src={chairpersonImg}
                alt={content.name}
                className="w-full h-[400px] lg:h-[500px] object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-white/90 text-sm font-medium">"</p>
              </div>
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-xl flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </ExperienceSection>
  );
};

interface SecretarySectionProps {
  content: {
    name: string;
    role: string;
    message: string;
  };
}

const SecretarySection = ({ content }: SecretarySectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1]);

  return (
    <ExperienceSection id="secretary-message" className="bg-gradient-to-b from-white via-blue-50/20 to-slate-50">
      <FloatingShape className="w-72 h-72 bottom-20 left-1/2 -translate-x-1/2 bg-blue-200/40" delay={0.5} />
      <GlowAccent className="w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div ref={ref} className="max-w-4xl w-full">
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ scale }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-blue-700 font-medium text-sm tracking-wide">Secretary Message</span>
          </motion.div>

          <div className="relative inline-block">
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full blur-2xl opacity-20"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={secretaryImg}
                alt={content.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/30 to-transparent" />
            </motion.div>
            <motion.div
              className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-xl flex items-center justify-center"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </motion.div>
          </div>

          <div>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-900">
              {content.name}
            </h2>
            <p className="text-blue-600 font-medium text-lg mt-2">{content.role}</p>
          </div>

          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full" />

          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">{content.message}</p>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to="/secretary-message"
              className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors group"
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

          <div className="flex items-center justify-center gap-6 pt-4">
            <motion.div
              className="flex items-center gap-2 text-slate-500 text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Administrative Excellence</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2 text-slate-500 text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Student Welfare</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </ExperienceSection>
  );
};

interface PrincipalSectionProps {
  content: {
    name: string;
    role: string;
    message: string;
  };
}

const PrincipalSection = ({ content }: PrincipalSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <ExperienceSection id="principal-message" className="relative">
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: bgY }}
        >
          <img
            src={principalImg}
            alt="Campus background"
            className="w-full h-[120%] object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/40" />
      </div>

      <FloatingShape className="w-[600px] h-[600px] -top-40 right-0 bg-emerald-500/20" delay={0} />
      <FloatingShape className="w-[400px] h-[400px] bottom-0 left-0 bg-blue-500/10" delay={1.5} />

      <div ref={ref} className="max-w-7xl w-full relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-medium text-sm tracking-wide">Principal Message</span>
          </motion.div>

          <h2 className="font-heading font-bold text-1xl lg:text-2xl text-white mt-6 leading-[1.1]">
            {content.name}
          </h2>

          <p className="text-emerald-400 font-medium text-lg mt-2">{content.role}</p>

          <div className="w-20 h-1 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full mt-6" />

          <p className="text-slate-300 text-lg leading-relaxed mt-6 max-w-xl">{content.message}</p>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to="/principal-message"
              className="inline-flex items-center gap-2 text-emerald-400 font-medium hover:text-emerald-300 transition-colors group"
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

          <motion.div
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
        </motion.div>

        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-blue-500/30 rounded-[2.5rem] blur-2xl" />
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img
                src={principalImg}
                alt={content.name}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/20" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">Academic Excellence</p>
                    <p className="text-slate-300 text-sm">Guiding since 2013</p>
                  </div>
                </div>
              </div>
            </div>
            <motion.div
              className="absolute -top-4 -right-4 w-20 h-20 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl flex items-center justify-center"
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-white font-heading font-bold">Q</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </ExperienceSection>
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