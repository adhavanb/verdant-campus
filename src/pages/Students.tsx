import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { motion, Variants } from "framer-motion";
import {
  Briefcase, Award, Shield, Heart, Link2, GraduationCap, TrendingUp, Landmark,
  UserCheck, ExternalLink, ShieldAlert, Users, Mic2, Calendar, MapPin
} from "lucide-react";
import { studentsData } from "@/data/studentsData";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "@/config";

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

const Students = () => {
  const [pages, setPages] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const data = studentsData;

  useEffect(() => {
    fetch(`${API_BASE_URL}/student_api.php?t=${Date.now()}`)
      .then(res => res.json())
      .then(result => {
        if (result.status && result.data) {
          const pagesMap: Record<string, any> = {};
          result.data.forEach((p: any) => { pagesMap[p.page_key] = p; });
          setPages(pagesMap);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const parseBlocks = (content: any) => {
    if (!content) return null;
    try {
      const parsed = JSON.parse(content);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
    } catch {
      return null;
    }
  };

  const parseRecords = (content: any) => {
    if (!content) return null;
    try {
      return JSON.parse(content);
    } catch {
      return null;
    }
  };

  const placementRecords = parseRecords(pages['placement_records']?.content) || data.placement;
  const scholarshipRecords = parseRecords(pages['scholarship_records']?.content) || data.scholarship;
  const supportRecords = parseRecords(pages['support_records']?.content) || {
    antiRagging: data.antiRagging,
    wardCounseling: data.wardCounseling,
    studyLink: data.studyLink
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-agri-soft border-t-agri-leaf rounded-full animate-spin mb-4" />
      <p className="text-agri-deep font-bold tracking-widest uppercase text-[10px]">Loading Students Corner...</p>
    </div>
  );

  return (
  <>
    <PageHero
      eyebrow="Students Corner"
      title="Where ambition meets opportunity."
      subtitle="A holistic ecosystem of placements, scholarships, mentorship and wellbeing — designed to help every student thrive."
      image={heroImg}
      quickLinks={[
        { label: "Placement Cell", href: "#placement" },
        { label: "Scholarships", href: "#scholarship" },
        { label: "Anti-Ragging", href: "#anti-ragging" },
        { label: "Ward Counseling", href: "#counseling" },
      ]}
    />

    <div className="container mx-auto px-6 lg:px-10 py-12 md:py-24 space-y-16 md:space-y-32">
      
      {/* 1. PLACEMENT CELL */}
      <section id="placement" className="scroll-mt-32">
        <SectionReveal>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-agri-soft flex items-center justify-center shrink-0 shadow-inner">
              <Briefcase className="w-8 h-8 text-agri-green" />
            </div>
            <div>
              <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-1">Career Growth</p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-agri-deep">Placement Cell</h2>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed text-justify mb-12 max-w-4xl whitespace-pre-line">
            {parseBlocks(pages.placement?.content)?.[0]?.body || data.placement.overview}
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* PG Education */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-agri-leaf" /> Graduates Pursuing PG
            </h3>
            
            <div className="space-y-8">
              {placementRecords.pgEducation.map((batch: any, idx: number) => (
                <div key={idx} className="space-y-4">
                  <h4 className="font-bold text-agri-green bg-agri-soft/30 inline-block px-3 py-1 rounded-md text-sm">{batch.batch} Batch</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-3">
                    {batch.students.map((student: any, i: number) => (
                      <motion.div key={i} variants={itemVariants} className="card-premium p-4 flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-agri-soft/50 flex items-center justify-center text-agri-leaf text-xs font-bold shrink-0">{i+1 < 10 ? `0${i+1}` : i+1}</div>
                        <div>
                          <h5 className="font-bold text-agri-deep text-sm">{student.name}</h5>
                          <p className="text-xs font-semibold text-agri-leaf mb-1">{student.degree}</p>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{student.uni}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Job Profiles */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-agri-leaf" /> Job Profiles
            </h3>
            
            <div className="space-y-8">
              {placementRecords.jobProfiles.map((batch: any, idx: number) => (
                <div key={idx} className="space-y-4">
                  <h4 className="font-bold text-agri-green bg-agri-soft/30 inline-block px-3 py-1 rounded-md text-sm">{batch.batch} Batch</h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {batch.students.map((student: any, i: number) => (
                      <motion.div key={i} variants={itemVariants} className="p-4 border border-border/60 bg-white shadow-sm rounded-xl hover:border-agri-leaf transition-all hover:shadow-md group">
                        <h5 className="font-bold text-agri-deep text-sm group-hover:text-agri-green transition-colors">{student.name}</h5>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{student.nature}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Motivational Lectures */}
        <SectionReveal>
          <div className="mt-16 p-6 sm:p-8 lg:p-12 rounded-[2.5rem] bg-agri-deep text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
             <div className="relative z-10">
               <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-8 flex items-center gap-3">
                 <Mic2 className="w-8 h-8 text-agri-yellow" /> Motivational Lectures & Awareness
               </h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {placementRecords.lectures.map((lecture: any, i: number) => (
                    <div key={i} className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-all">
                      <p className="font-bold text-agri-yellow text-sm mb-2">{lecture.person}</p>
                      <p className="text-xs text-white/80 mb-4 leading-relaxed">{lecture.purpose}</p>
                      <div className="flex items-center gap-2 text-[10px] text-white/40 font-bold uppercase tracking-widest mt-auto">
                        <Calendar className="w-3 h-3" /> {lecture.year}
                      </div>
                    </div>
                  ))}
               </div>
             </div>
          </div>
        </SectionReveal>
      </section>

      {/* 2. SCHOLARSHIPS */}
      <section id="scholarship" className="scroll-mt-32">
        <SectionReveal>
          <div className="columns-1 md:columns-2 gap-6 lg:gap-12 space-y-6">
            
            {/* OVERVIEW & NODAL OFFICER */}
            <div className="break-inside-avoid space-y-6 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-agri-yellow/20 flex items-center justify-center shrink-0 shadow-inner">
                <Award className="w-8 h-8 text-agri-yellow" />
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-agri-deep">{pages.scholarship?.title || "Scholarships"}</h2>
              
              {parseBlocks(pages.scholarship?.content)?.[0]?.body ? (
                <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                  {parseBlocks(pages.scholarship?.content)?.[0]?.body}
                </p>
              ) : (
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> Financial assistance given to students to help pay for their education.</li>
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> Renewable and provided each semester or year.</li>
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> Students must be native of Tamil Nadu.</li>
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> One student can avail only one Govt. scholarship.</li>
                  <li className="flex gap-2 items-start text-red-500/80"><div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" /> Students admitted under Industrial/NRI quota are not eligible.</li>
                </ul>
              )}

              <div className="p-6 rounded-2xl bg-white border border-border shadow-xl mt-6">
                <p className="text-[10px] text-agri-leaf tracking-widest uppercase font-bold mb-3">Institute Nodal Officer</p>
                <p className="font-heading font-bold text-xl text-agri-deep mb-1">{scholarshipRecords.nodalOfficer.name}</p>
                <p className="text-xs text-muted-foreground mb-4">{scholarshipRecords.nodalOfficer.qualifications}</p>
                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm font-bold text-agri-deep">{scholarshipRecords.nodalOfficer.designation}</p>
                  <p className="text-xs text-muted-foreground mt-1">{scholarshipRecords.nodalOfficer.department}</p>
                </div>
              </div>
            </div>

            {/* GOVERNMENT SCHOLARSHIPS TITLE */}
            <div className="break-inside-avoid pt-2 mb-4">
              <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2">
                <Landmark className="w-6 h-6 text-agri-leaf" /> Government Scholarships
              </h3>
            </div>

            {/* GOVERNMENT SCHOLARSHIPS CARDS */}
            {scholarshipRecords.government.map((s: any, i: number) => (
              <motion.div 
                key={`gov-${i}`} 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants}
                className="break-inside-avoid mb-6 card-premium p-5 sm:p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-agri-soft/40 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                    <h4 className="font-heading font-bold text-xl text-agri-deep max-w-[80%]">{s.name}</h4>
                    <div className="bg-agri-soft text-agri-primary text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap self-start border border-agri-soft shadow-sm">
                      {s.amount}
                    </div>
                  </div>
                  <p className="text-[10px] font-bold text-agri-leaf tracking-widest uppercase mb-3 border-b border-border/50 pb-3">{s.fundedBy}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed text-justify">{s.eligibility}</p>
                </div>
              </motion.div>
            ))}

            {/* PRIVATE SCHOLARSHIPS TITLE */}
            <div className="break-inside-avoid pt-6 mt-6 border-t border-border/60 mb-4">
              <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2">
                <Heart className="w-6 h-6 text-agri-leaf" /> Private Scholarships
              </h3>
            </div>

            {/* PRIVATE SCHOLARSHIPS CARDS */}
            {scholarshipRecords.private.map((s: any, i: number) => (
              <motion.div 
                key={`priv-${i}`} 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants}
                className="break-inside-avoid mb-6 card-premium p-6 sm:p-8 relative overflow-hidden border-agri-yellow/30 bg-agri-yellow/5"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                  <h4 className="font-heading font-bold text-xl text-agri-deep max-w-[80%]">{s.name}</h4>
                  <div className="bg-agri-yellow/20 text-agri-deep text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap self-start">
                    {s.amount}
                  </div>
                </div>
                <p className="text-[10px] font-bold text-agri-leaf tracking-widest uppercase mb-3 border-b border-border/50 pb-3">{s.fundedBy}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.eligibility}</p>
              </motion.div>
            ))}

          </div>
        </SectionReveal>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* 3. ANTI-RAGGING */}
        <section id="anti-ragging" className="scroll-mt-32">
          <SectionReveal className="h-full flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center shrink-0 shadow-inner">
                <ShieldAlert className="w-7 h-7 text-red-600" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-agri-deep">Anti-Ragging</h2>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-red-100 shadow-lg flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 text-justify whitespace-pre-line">
                {supportRecords.antiRagging.intro}
              </p>
              <ul className="space-y-4 text-sm text-muted-foreground mb-8">
                {supportRecords.antiRagging.measures.map((m: any, i: number) => (
                  <li key={i} className="flex gap-3"><CheckCircleIcon /> {m}</li>
                ))}
              </ul>
              
              <div className="p-5 rounded-2xl bg-red-50 border border-red-100">
                <h4 className="font-bold text-red-900 mb-3 text-sm">Committee Composition</h4>
                <div className="grid grid-cols-[100px_1fr] gap-2 text-sm text-red-800/80 mb-4">
                  <div className="font-semibold text-red-900">Chairman:</div><div>{supportRecords.antiRagging.committee.chairman}</div>
                  <div className="font-semibold text-red-900">Vice Chair:</div><div>{supportRecords.antiRagging.committee.viceChairman}</div>
                </div>
                <div className="text-xs text-red-800/80 space-y-1">
                  <p><span className="font-semibold text-red-900">Members:</span> {supportRecords.antiRagging.committee.members.join(", ")}</p>
                  <p><span className="font-semibold text-red-900">External:</span> {supportRecords.antiRagging.committee.externalMembers.join(", ")}</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* 4 & 5. WARD COUNSELING & STUDY LINKS */}
        <div className="space-y-12">
          <section id="counseling" className="scroll-mt-32">
            <SectionReveal>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 shadow-inner">
                  <Heart className="w-7 h-7 text-blue-500" />
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-agri-deep">Ward Counseling</h2>
              </div>
              <div className="bg-white rounded-3xl p-8 border border-border shadow-md">
                <p className="text-sm text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
                  {supportRecords.wardCounseling.overview}
                </p>
              </div>
            </SectionReveal>
          </section>

          <section id="study-link" className="scroll-mt-32">
            <SectionReveal>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-agri-soft flex items-center justify-center shrink-0 shadow-inner">
                  <Link2 className="w-7 h-7 text-agri-green" />
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-agri-deep">Study Links</h2>
              </div>
              <div className="space-y-3">
                {supportRecords.studyLink.links.map((link: any, i: number) => (
                  <a 
                    key={i} 
                    href={link.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-white border border-border hover:border-agri-leaf hover:shadow-md transition-all group"
                  >
                    <span className="font-semibold text-agri-deep group-hover:text-agri-green transition-colors">{link.title}</span>
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-agri-leaf transition-colors" />
                  </a>
                ))}
              </div>
            </SectionReveal>
          </section>
        </div>
      </div>

    </div>
  </>
  );
};

const CheckCircleIcon = () => (
  <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default Students;