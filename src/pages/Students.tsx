import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { motion, Variants } from "framer-motion";
import {
  Briefcase,
  Award,
  Shield,
  Heart,
  Link2,
  GraduationCap,
  TrendingUp,
  Landmark,
  UserCheck,
  ExternalLink,
  ShieldAlert,
  Users
} from "lucide-react";

// --- DATA ---
const pgStudents1415 = [
  { name: "Sabarinathan. B", subject: "M.Sc. (Geo – Informatics)", uni: "TNAU, Coimbatore" },
  { name: "Arul Kumaran. S", subject: "M.Sc. (Seed Technology)", uni: "Annamalai University, Chidambaram" }
];
const pgStudents1516 = [
  { name: "Diya Amreen", subject: "M.Sc. (Seed Science and Technology)", uni: "College of Agriculture, Vellayani, Trivandrum" },
  { name: "Nandhini. N", subject: "M.Sc.(ABM)", uni: "TNAU, Coimbatore" },
  { name: "Naveen Prakash. V", subject: "M.Sc.(Agronomy)", uni: "TNAU, Coimbatore" },
  { name: "Snaga. N", subject: "M.Sc.", uni: "TNAU, Coimbatore" },
  { name: "Shanmuga Priya. S", subject: "MBA", uni: "D.J. Academy for Management Excellence, Coimbatore" },
];

const jobProfile1415 = [
  { name: "Kannan. M", job: "Sub Inspector (finger print), Ooty" },
  { name: "Kausalya. S", job: "SBI Consultancy, Chennai" },
  { name: "Pranav saseendran. S", job: "Assistant Field Officer, Canara bank, Kerala" },
  { name: "Vinumitha. T", job: "Gramindaksevak (GDS), Department of posts, Erode" },
  { name: "Nandhini. V", job: "Gramindaksevak (GDS), Chengalpattu" },
  { name: "Meiyalagan. B", job: "Block Technology Manager(BTM), Thiruvallur" },
  { name: "Naganandhini. M", job: "Assistant Technology Manager(ATM), Nambiyur" },
  { name: "L.L. Shruthi", job: "CCE Co-ordinator, ADA Office, Kolathur" },
  { name: "Mathan. P", job: "Technical and sales specialist, Snega Synergy Solutions" },
  { name: "Hemavathy. D", job: "Assistant Field Officer, Bank of Baroda, Attur" },
  { name: "Indhu. V", job: "Owner, IndhuFertiliers, Thungapuram" },
  { name: "Karthick. S", job: "Sales Officer, Bannari Amman Sugars Ltd" },
  { name: "Shivram. K", job: "Proprietor, Sri Murugan Textiles, Sendurai" },
  { name: "Sri prabhu", job: "Field officer, Formsons Agri Solutions Pvt. Ltd" }
];
const jobProfile1516 = [
  { name: "Gobinath. P", job: "Field Development Officer in BASF, Udumalpet" }
];

const govtScholarships = [
  { name: "Community Scholarship for BC, MBC", funded: "Tamil Nadu state Govt BC Welfare Department", eligibility: "Annual income < 2.5 lakhs. Eligible students can apply through SSP portal. Educational assistance to the students of BC and MBC for counseling.", amount: "Rs. 10,000/- to 15,000/- per year" },
  { name: "Community Scholarship for SC, ST", funded: "Union Govt (60%) & State Adi Dravida/Tribal welfare (40%)", eligibility: "Annual income < 2.5 lakhs. Both counseling and management quota students.", amount: "Rs. 50,000/- year + Maintenance" },
  { name: "National Scholarship Portal", funded: "Union Government Minority welfare department", eligibility: "Assistance to minority communities (Buddhists, Christians, Jain, Muslims, Sikhs, Parsi).", amount: "As per Govt. norms" },
  { name: "First Graduate Fellowship", funded: "Government of India", eligibility: "First Graduate of the family. Nativity of Tamil Nadu. Only counseling students.", amount: "Rs. 20,000/- year" },
  { name: "Chief Minister’s Public Relief Fund", funded: "Govt of Tamil Nadu", eligibility: "Native of Tamilnadu with annual income < Rs.72,000/year.", amount: "Rs. 50,000/- (One time)" },
  { name: "Pudhumai Penn Scheme", funded: "Govt of Tamil Nadu", eligibility: "Girl students (Classes VI to XII in Govt school) entering higher education for the first time.", amount: "Rs. 1,000/- month" },
  { name: "State Govt Reservation Quota (7.5%)", funded: "Govt of Tamil Nadu", eligibility: "Students who have completed their Classes VI to XII in State Govt. School.", amount: "Rs. 90,225/- per year" }
];

const privateScholarships = [
  { name: "WORD - Women’s Organization Rural Development", funded: "NGO", eligibility: "Parent having heavy vehicle driving license. Annual income < 72,000/-.", amount: "Rs. 18,000/- per semester" }
];

const studyLinks = [
  { title: "ICAR e-Learning Course material", url: "https://ecourses.icar.gov.in/" },
  { title: "TNAU e-Learning Course material", url: "http://eagri.org/" },
  { title: "TNAU agri tech Portal", url: "http://agritech.tnau.ac.in/" }
];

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

const Students = () => (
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

    <div className="container mx-auto px-6 lg:px-10 py-24 space-y-32">
      
      {/* 1. PLACEMENT CELL */}
      <section id="placement" className="scroll-mt-32">
        <SectionReveal>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-agri-soft flex items-center justify-center shrink-0 shadow-inner">
              <Briefcase className="w-8 h-8 text-agri-green" />
            </div>
            <div>
              <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-1">Career Growth</p>
              <h2 className="font-heading text-4xl font-bold text-agri-deep">Placement Cell</h2>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed text-justify mb-12 max-w-4xl">
            As a result of quality education provided at JKKMCAS, graduates have secured jobs in the Department of Agriculture, State department of police, Department of Post, banking sector, seed and sugar companies, farmer producer companies, public extension systems, and consultancy services. A number of them are successfully preparing for national/state level competitive exams.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-2 gap-6 lg:gap-12">
          {/* PG Education */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-agri-leaf" /> Graduates Pursuing PG
            </h3>
            
            <div className="space-y-4">
              <h4 className="font-bold text-agri-green bg-agri-soft/30 inline-block px-3 py-1 rounded-md">2015-16 Batch</h4>
              {pgStudents1516.map((student, i) => (
                <motion.div key={i} variants={itemVariants} className="card-premium p-4 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-agri-soft/50 flex items-center justify-center text-agri-leaf font-bold shrink-0">0{i+1}</div>
                  <div>
                    <h5 className="font-bold text-agri-deep">{student.name}</h5>
                    <p className="text-sm font-semibold text-agri-leaf">{student.subject}</p>
                    <p className="text-xs text-muted-foreground mt-1">{student.uni}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="space-y-4 pt-4">
              <h4 className="font-bold text-agri-green bg-agri-soft/30 inline-block px-3 py-1 rounded-md">2014-15 Batch</h4>
              {pgStudents1415.map((student, i) => (
                <motion.div key={i} variants={itemVariants} className="card-premium p-4 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-agri-soft/50 flex items-center justify-center text-agri-leaf font-bold shrink-0">0{i+1}</div>
                  <div>
                    <h5 className="font-bold text-agri-deep">{student.name}</h5>
                    <p className="text-sm font-semibold text-agri-leaf">{student.subject}</p>
                    <p className="text-xs text-muted-foreground mt-1">{student.uni}</p>
                  </div>
                </motion.div>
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
            
            <div className="space-y-4">
              <h4 className="font-bold text-agri-green bg-agri-soft/30 inline-block px-3 py-1 rounded-md">2015-16 Batch</h4>
              {jobProfile1516.map((student, i) => (
                <motion.div key={i} variants={itemVariants} className="p-4 border-l-4 border-agri-leaf bg-white shadow-sm rounded-r-xl">
                  <h5 className="font-bold text-agri-deep">{student.name}</h5>
                  <p className="text-sm text-muted-foreground mt-1">{student.job}</p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3 pt-4">
              <h4 className="font-bold text-agri-green bg-agri-soft/30 inline-block px-3 py-1 rounded-md mb-2">2014-15 Batch</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {jobProfile1415.map((student, i) => (
                  <motion.div key={i} variants={itemVariants} className="p-4 border border-border/60 bg-white shadow-sm rounded-xl hover:border-agri-leaf transition-colors">
                    <h5 className="font-bold text-agri-deep text-sm">{student.name}</h5>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{student.job}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SCHOLARSHIPS */}
      <section id="scholarship" className="scroll-mt-32">
        <SectionReveal>
          <div className="flex flex-row gap-6 md:gap-12 items-start">
            <div className="md:w-1/3">
              <div className="sticky top-32">
                <div className="w-16 h-16 rounded-2xl bg-agri-yellow/20 flex items-center justify-center shrink-0 shadow-inner mb-6">
                  <Award className="w-8 h-8 text-agri-yellow" />
                </div>
                <h2 className="font-heading text-4xl font-bold text-agri-deep mb-4">Scholarships</h2>
                <ul className="space-y-3 text-sm text-muted-foreground mb-8">
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> Financial assistance given to students to help pay for their education.</li>
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> Renewable and provided each semester or year.</li>
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> Students must be native of Tamil Nadu.</li>
                  <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-agri-leaf mt-1.5 shrink-0" /> One student can avail only one Govt. scholarship.</li>
                  <li className="flex gap-2 items-start text-red-500/80"><div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" /> Students admitted under Industrial/NRI quota are not eligible.</li>
                </ul>

                <div className="p-6 rounded-2xl bg-agri-deep text-white shadow-xl">
                  <p className="text-xs text-agri-yellow tracking-widest uppercase mb-2">Institute Nodal Officer</p>
                  <p className="font-heading font-bold text-xl mb-1">Mrs. P. LATHA</p>
                  <p className="text-sm text-white/80">M.Sc., M.Phil., B.Ed.,M.L.I.S.</p>
                  <p className="text-xs text-white/60 mt-3">Assistant Professor (COM)<br/>Department of Social Sciences</p>
                </div>
              </div>
            </div>

            <div className="md:w-2/3 space-y-8">
              <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2">
                <Landmark className="w-6 h-6 text-agri-leaf" /> Government Scholarships
              </h3>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
                className="space-y-4"
              >
                {govtScholarships.map((s, i) => (
                  <motion.div key={i} variants={itemVariants} className="card-premium p-6 sm:p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-agri-soft/40 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                        <h4 className="font-heading font-bold text-xl text-agri-deep max-w-[80%]">{s.name}</h4>
                        <div className="bg-agri-soft text-agri-primary text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap self-start">
                          {s.amount}
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-agri-leaf tracking-wide uppercase mb-3 border-b border-border/50 pb-3">{s.funded}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.eligibility}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <h3 className="font-heading text-2xl font-bold text-agri-deep flex items-center gap-2 pt-8 border-t border-border/60">
                <Briefcase className="w-6 h-6 text-agri-leaf" /> Private Scholarships
              </h3>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
                {privateScholarships.map((s, i) => (
                  <motion.div key={i} variants={itemVariants} className="card-premium p-6 sm:p-8 relative overflow-hidden border-agri-yellow/30">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                      <h4 className="font-heading font-bold text-xl text-agri-deep max-w-[80%]">{s.name}</h4>
                      <div className="bg-agri-yellow/20 text-agri-deep text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap self-start">
                        {s.amount}
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-agri-leaf tracking-wide uppercase mb-3 border-b border-border/50 pb-3">{s.funded}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.eligibility}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <div className="grid grid-cols-2 gap-6 md:gap-12">
        {/* 3. ANTI-RAGGING */}
        <section id="anti-ragging" className="scroll-mt-32">
          <SectionReveal className="h-full flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center shrink-0 shadow-inner">
                <ShieldAlert className="w-7 h-7 text-red-600" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-agri-deep">Anti-Ragging</h2>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-red-100 shadow-lg flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 text-justify">
                This Institute follows the rules, regulations, and guidelines issued under "UGC Regulations on curbing the menace of ragging in higher educational institutions, 2009" and Tamil Nadu Prohibition of Ragging ACT, 1997.
              </p>
              <ul className="space-y-4 text-sm text-muted-foreground mb-8">
                <li className="flex gap-3"><CheckCircleIcon /> Various preventive measures are taken to preserve a Culture of Ragging Free Environment.</li>
                <li className="flex gap-3"><CheckCircleIcon /> Banners indicating ragging information and helplines are displayed in all Academic blocks and Hostels.</li>
              </ul>
              
              <div className="p-5 rounded-2xl bg-red-50 border border-red-100">
                <h4 className="font-bold text-red-900 mb-3 text-sm">Committee Composition</h4>
                <div className="grid grid-cols-[100px_1fr] gap-2 text-sm text-red-800/80 mb-4">
                  <div className="font-semibold text-red-900">Chairman:</div><div>Principal</div>
                  <div className="font-semibold text-red-900">Vice Chair:</div><div>Academic Co-ordinator</div>
                </div>
                <div className="text-xs text-red-800/80 space-y-1">
                  <p><span className="font-semibold text-red-900">Members:</span> Head of Departments, Assistant Professors (Economics, Forestry), Student members from I, II & III year B.Sc. (Hons.)</p>
                  <p><span className="font-semibold text-red-900">External:</span> Inspector of Police, Bungalowpudur & Sathy</p>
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
                <h2 className="font-heading text-3xl font-bold text-agri-deep">Ward Counseling</h2>
              </div>
              <div className="bg-white rounded-3xl p-8 border border-border shadow-md">
                <p className="text-sm text-muted-foreground leading-relaxed text-justify">
                  The Principal of this Institute had nominated a list of ward counselors and allotted a group of not less than five students to each nominated ward Counselor. The ward Counselors have been counseling the group of students in curricular and extra-curricular activities for the entire period of the degree programme by conducting periodical meetings.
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
                <h2 className="font-heading text-3xl font-bold text-agri-deep">Study Links</h2>
              </div>
              <div className="space-y-3">
                {studyLinks.map((link, i) => (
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

const CheckCircleIcon = () => (
  <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default Students;