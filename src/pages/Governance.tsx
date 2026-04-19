import { motion } from "framer-motion";
import { Users, Landmark, BookOpenCheck, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PageHero from "@/components/PageHero";
import heroImg from "@/assets/page-governance.jpg";
import m1 from "@/assets/member-1.jpg";
import m2 from "@/assets/member-2.jpg";
import m3 from "@/assets/member-3.jpg";
import m4 from "@/assets/member-4.jpg";
import m5 from "@/assets/member-5.jpg";
import m6 from "@/assets/member-6.jpg";

const advisory = [
  { name: "Dr. R. Krishnamurthy", role: "Chief Advisor", img: m1, gradient: "from-emerald-500 to-teal-700" },
  { name: "Mrs. Lakshmi Venkatesan", role: "Senior Academic Advisor", img: m2, gradient: "from-purple-500 to-indigo-700" },
  { name: "Dr. S. Ramanathan", role: "Research Advisor", img: m3, gradient: "from-amber-500 to-orange-600" },
  { name: "Prof. Meenakshi Iyer", role: "Curriculum Advisor", img: m4, gradient: "from-rose-500 to-pink-700" },
  { name: "Dr. Arun Kumar", role: "Industry Advisor", img: m5, gradient: "from-sky-500 to-blue-700" },
  { name: "Dr. Priya Subramanian", role: "Innovation Advisor", img: m6, gradient: "from-lime-500 to-emerald-700" },
];

const governingCouncil = [
  { name: "Mrs. M. Vasanthakumari Munirajah", role: "Chairperson" },
  { name: "Mrs. M. Kasthuri Priya Krupakar Murali", role: "Secretary" },
  { name: "Dr. M. Kalyanasundaram", role: "Principal" },
  { name: "Dr. R. Krishnamurthy", role: "Academic Member" },
  { name: "Mr. V. Suresh Kumar", role: "Treasurer" },
  { name: "Dr. P. Anand", role: "Member — TNAU Nominee" },
];

const boardOfStudies = [
  { name: "Dr. M. Kalyanasundaram", role: "Chairman, BoS" },
  { name: "Dr. S. Ramanathan", role: "External Subject Expert" },
  { name: "Prof. Meenakshi Iyer", role: "Curriculum Member" },
  { name: "Dr. Arun Kumar", role: "Industry Representative" },
  { name: "Mrs. K. Anitha", role: "Faculty Representative" },
];

const womenCommittee = [
  { name: "Prof. Meenakshi Iyer", role: "Presiding Officer" },
  { name: "Mrs. Lakshmi Venkatesan", role: "Senior Faculty Member" },
  { name: "Dr. Priya Subramanian", role: "Faculty Member" },
  { name: "Adv. Sandhya Raghavan", role: "External Member (NGO)" },
  { name: "Ms. Divya Ranganathan", role: "Student Representative" },
];

const sections = [
  { id: "advisory", icon: Users, label: "Advisory Committee" },
  { id: "council", icon: Landmark, label: "Governing Council" },
  { id: "bos", icon: BookOpenCheck, label: "Board of Studies" },
  { id: "icc", icon: ShieldCheck, label: "Internal Complaints Committee" },
];

const MemberTable = ({ data }: { data: { name: string; role: string }[] }) => (
  <div className="overflow-hidden rounded-2xl border border-border/60 bg-white/60 backdrop-blur-sm">
    <table className="w-full">
      <thead className="bg-agri-soft/60">
        <tr>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4 w-16">#</th>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4">Name</th>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4">Role</th>
        </tr>
      </thead>
      <tbody>
        {data.map((m, i) => (
          <tr key={m.name} className="border-t border-border/40 hover:bg-agri-soft/30 transition-colors">
            <td className="px-6 py-4 text-sm text-muted-foreground font-mono">{String(i + 1).padStart(2, "0")}</td>
            <td className="px-6 py-4 font-semibold text-agri-deep">{m.name}</td>
            <td className="px-6 py-4 text-muted-foreground">{m.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Governance = () => {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Oversight"
        title="Governance"
        subtitle="The committees, councils and boards that uphold transparency, accountability and academic excellence at JKKMCAS."
        image={heroImg}
        quickLinks={sections.map((s) => ({ label: s.label, href: `#${s.id}` }))}
      />

      {/* ───────── ADVISORY COMMITTEE ───────── */}
      <section id="advisory" className="relative py-24 lg:py-28 overflow-hidden bg-gradient-to-b from-background to-agri-soft/30">
        <div className="absolute -top-32 right-0 w-[28rem] h-[28rem] rounded-full bg-agri-leaf/10 blur-3xl" />
        <div className="container relative mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Strategic Counsel
            </p>
            <h2 className="font-heading font-black text-4xl lg:text-5xl text-agri-deep mb-4">
              Advisory Committee
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
              Distinguished academics and industry leaders guiding our long-term direction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {advisory.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl overflow-hidden bg-white shadow-[0_8px_30px_rgba(5,80,40,0.08)] hover:shadow-[0_20px_55px_rgba(5,80,40,0.18)] transition-shadow duration-500"
              >
                {/* Gradient backdrop shape */}
                <div className={`absolute inset-x-0 top-0 h-44 bg-gradient-to-br ${m.gradient}`}>
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay"
                    style={{ background: "radial-gradient(circle at 30% 20%, white, transparent 60%)" }}
                  />
                </div>

                <div className="relative pt-12 px-6 pb-7 flex flex-col items-center text-center">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-white shadow-xl mb-5">
                    <img
                      src={m.img}
                      alt={m.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-agri-deep">{m.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{m.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── GOVERNING COUNCIL ───────── */}
      <section id="council" className="relative py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Decision-Making Body
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep">
              Governing Council
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <MemberTable data={governingCouncil} />
          </motion.div>
        </div>
      </section>

      {/* ───────── BOARD OF STUDIES + ICC (accordions) ───────── */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-agri-soft/30 to-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Academic & Welfare
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep">
              Boards & Committees
            </h2>
          </motion.div>

          <Accordion type="single" collapsible defaultValue="bos" className="space-y-4">
            <AccordionItem
              id="bos"
              value="bos"
              className="border border-border/60 rounded-2xl bg-white/70 backdrop-blur-sm px-6 shadow-[0_4px_20px_rgba(5,80,40,0.05)] hover:shadow-[0_10px_30px_rgba(5,80,40,0.1)] transition-shadow"
            >
              <AccordionTrigger className="hover:no-underline font-heading font-bold text-lg text-agri-deep py-5">
                <span className="flex items-center gap-3">
                  <BookOpenCheck className="w-5 h-5 text-agri-primary" />
                  Board of Studies
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-6">
                <MemberTable data={boardOfStudies} />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              id="icc"
              value="icc"
              className="border border-border/60 rounded-2xl bg-white/70 backdrop-blur-sm px-6 shadow-[0_4px_20px_rgba(5,80,40,0.05)] hover:shadow-[0_10px_30px_rgba(5,80,40,0.1)] transition-shadow"
            >
              <AccordionTrigger className="hover:no-underline font-heading font-bold text-lg text-agri-deep py-5">
                <span className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-agri-primary" />
                  Prevention of Women Sexual Harassment Committee
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-6 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Internal Complaints Committee (ICC) ensures a safe, respectful and inclusive environment
                  for every woman on campus, in line with the POSH Act, 2013.
                </p>
                <MemberTable data={womenCommittee} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
};

export default Governance;
