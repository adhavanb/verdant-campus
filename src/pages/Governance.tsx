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

const advisory = [
  { 
    name: "Dr. C. Ramasamy", 
    title: "Former Vice Chancellor, Tamil Nadu Agricultural University", 
    img: m1, 
    gradient: "from-emerald-500 to-teal-700",
    description: "Prof. Dr. C. Ramasamy is a former Vice-Chancellor of Tamil Nadu Agricultural University (TNAU), having served two terms from 2002 to 2008. He is also a former member of the Planning Commission, Government of Tamil Nadu, and has contributed to key educational reforms through high-level committees. He has been associated with prestigious institutions such as IARI, New Delhi, and international collaborations led by Cornell University.He earned his Ph.D. in 1980 and was educated at the University of Minnesota, USA, and TNAU. He served as Director of the Centre for Agricultural and Rural Development Studies at TNAU and coordinated major international agricultural projects. He has authored 73 research papers, 6 books, and 51 book chapters."
  },
  { 
    name: "Dr.P.G.Chengappa", 
    title: "Former Vice Chancellor, University of Agricultural Sciences, Bengaluru", 
    img: m2, 
    gradient: "from-purple-500 to-indigo-700",
    description: "Dr. P.G. Chengappa is a leading agricultural economist and former Vice-Chancellor of the University of Agricultural Sciences, Bengaluru. A policy expert in agri-business and trade, he has served as a visiting professor at renowned universities including Reading, Wales, Iowa State, and Purdue, and was honored as a National Professor by ICAR. He has published over 100 research papers and held key leadership roles in professional bodies such as the Indian Society of Agricultural Economics. He has also served as a consultant to major international organizations, including IFPRI, FAO, and IRRI, and as an independent director in prominent agri-business companies."
  },
  { 
    name: "Dr.S.Prabhukumar", 
    title: "Former Director, ATARI- ICAR, Benagluru&Ludhiana", 
    img: m3, 
    gradient: "from-amber-500 to-orange-600",
    description: "Dr. S. Prabukumar is a former Director of ATARI, ICAR (Bangalore and Ludhiana), with a Ph.D. in Agricultural Extension. He has overseen Krishi Vigyan Kendras (KVKs) across 11 states and played a key role in strengthening agricultural extension systems.During his tenure, he established 42 new KVKs, with several receiving national and zonal Best KVK awards. A distinguished academic, he has earned multiple honors including University Gold Medal, prestigious subject medals, and Fellowship of the Society of Extension Education."
  },
  { 
    name: "Dr.V.Puhazhendhi", 
    title: "Former Professor, Konkuk University, Seoul, South Korea", 
    img: m4, 
    gradient: "from-rose-500 to-pink-700",
    description: "Dr. Puhazhendhi holds a Ph.D. in Agricultural Economics and is an independent consultant in development economics. He has served as a Professor at Konkuk University, Seoul, and spent over 25 years with NABARD.He has worked as a consultant for leading international organizations, including IFPRI (Washington), UNDP (Kuala Lumpur), IFAD, and CIDA, contributing to major global development and agricultural projects.."
  },
];

const governingCouncil = [
  { name: "Mrs. Kasturi Priya Krupakar Murali", role: "Chairperson", designation: "Secretary, AJKKSCT" },
  { name: "Dr. S. Krupakar Murali", role: "Member", designation: "Director of Research, AJKKSCT" },
  { name: "Dr. R. P. Murthy", role: "Member", designation: "M.B.B.S., Arakankottai" },
  { name: "T.N. Ramachandran", role: "Member", designation: "Chartered Accountant, Komarapalayam" },
  { name: "Mr. N. Myilsamy", role: "Member", designation: "Whole Time Director, Numax Foods Pvt. Ltd., Annur" },
  { name: "Mr. S. Chinnasamy", role: "Member", designation: "Joint Director of Agriculture, Erode" },
  { name: "Dr. P. Alagesan", role: "Member", designation: "Senior Scientist and Head, KVK, Gobichettipalayam" },
  { name: "Dr. P. G. Chengappa", role: "Member", designation: "Former Vice Chancellor, UAS, Bengaluru" },
  { name: "Dr. V. Puhazhendhi", role: "Member", designation: "Former Professor, Konkuk University" },
  { name: "Dr. J. S. Kennedy", role: "Member", designation: "Dean, SPGS, TNAU, Coimbatore" },
  { name: "Dr. M. Kalyanasundaram", role: "Member Secretary", designation: "Principal, JKKMCAS" },
];

const boardOfStudies = [
  { name: "Dr. M. Kalyanasundaram", role: "Chairman", designation: "Principal" },
  { name: "Member Secretary", role: "Member Secretary", designation: "Senior most Assistant Professor" },
  { name: "Heads of Departments", role: "Members", designation: "All HODs" },
  { name: "Assistant Professor (Senior most)", role: "Members", designation: "Assistant Professor (Senior most)" },
  { name: "Assistant Professor (Senior most)", role: "Members", designation: "Assistant Professor (Senior most)" },
  { name: "External Expert 1", role: "External Expert", designation: "Subject Expert" },
  { name: "External Expert 2", role: "External Expert", designation: "Academic Expert" },
];

const womenCommittee = [
  { name: "Chairperson", role: "Chairperson", designation: "Secretary, JKKM Institutions" },
  { name: "One Head of Departments", role: "Member", designation: "Women" },
  { name: "One Staff Advisor", role: "Member", designation: "Women" },
  { name: "One Assistant Professor", role: "Member", designation: "Women" },
  { name: "One Non-teaching Staff", role: "Member", designation: "Women" },
  { name: "Four Students", role: "Members", designation: "One from each year (Women)" },
  { name: "One External Member", role: "External Member", designation: "Women" },
];

const sections = [
  { id: "advisory", icon: Users, label: "Advisory Committee" },
  { id: "council", icon: Landmark, label: "Governing Council" },
  { id: "bos", icon: BookOpenCheck, label: "Board of Studies" },
  { id: "icc", icon: ShieldCheck, label: "Prevention of Women Sexual Harassment Committee" },
];

const MemberTable = ({ data }: { data: { name: string; role: string; designation?: string }[] }) => (
  <div className="overflow-hidden rounded-2xl border border-border/60 bg-white/60 backdrop-blur-sm">
    <table className="w-full">
      <thead className="bg-agri-soft/60">
        <tr>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4 w-16">#</th>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4">Name</th>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4">Designation</th>
        </tr>
      </thead>
      <tbody>
        {data.map((m, i) => (
          <tr key={m.name} className="border-t border-border/40 hover:bg-agri-soft/30 transition-colors">
            <td className="px-6 py-4 text-sm text-muted-foreground font-mono">{String(i + 1).padStart(2, "0")}</td>
            <td className="px-6 py-4 font-semibold text-agri-deep">{m.name}</td>
            <td className="px-6 py-4 text-muted-foreground">{m.designation || m.role}</td>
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
      <section id="advisory" className="py-16 lg:py-20 bg-gradient-to-b from-background to-agri-soft/20">
        <div className="container mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Strategic Guidance
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep">
              Advisory Committee
            </h2>
          </motion.div>

          <div className="flex flex-col gap-8 lg:gap-12">
            {advisory.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-6 md:gap-10 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className="flex-shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-xl ring-4 ring-white/50">
                  <img
                    src={m.img}
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className={`flex-1 p-6 md:p-8 rounded-2xl bg-gradient-to-br ${m.gradient} text-white shadow-lg`}>
                  <h3 className="text-xl md:text-2xl font-bold">{m.name}</h3>
                  <p className="text-sm opacity-80 mt-1 mb-4">{m.title}</p>
                  <p className="text-sm md:text-base leading-relaxed opacity-90">
                    {m.description}
                  </p>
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

      {/* ───────── BOARD OF STUDIES ───────── */}
      <section id="bos" className="relative py-20 lg:py-28 bg-gradient-to-b from-agri-soft/30 to-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Academic Welfare
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep">
              Board of Studies
            </h2>
          </motion.div>

          <div className="border border-border/60 rounded-2xl bg-white/70 backdrop-blur-sm px-6 shadow-[0_4px_20px_rgba(5,80,40,0.05)]">
            <div className="mb-6 space-y-3 py-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                The institution has constituted Board of Studies at College level to conduct meeting every year to discuss about the changes to be made in the implementation of curricula, teaching methodologies, practical evaluation, hands on training, experiential learning programme and allocation of optional subjects.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The Board of Studies proceedings are submitted to the Governing Council for further approval and providing required logistics.
              </p>
              <p className="text-sm font-semibold text-agri-deep mt-4">The Composition of the BoS is given below:</p>
            </div>
            <MemberTable data={boardOfStudies} />
          </div>
        </div>
      </section>

      {/* ───────── PREVENTION OF WOMEN SEXUAL HARASSMENT COMMITTEE ───────── */}
      <section id="icc" className="relative py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Welfare & Safety
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep">
              Prevention of Women Sexual Harassment Committee
            </h2>
          </motion.div>

          <div className="border border-border/60 rounded-2xl bg-white/70 backdrop-blur-sm px-6 shadow-[0_4px_20px_rgba(5,80,40,0.05)]">
            <div className="mb-6 space-y-3 py-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Composition of the Committee for prevention of Sexual Harassment of Women at Workplace:
              </p>
            </div>
            <MemberTable data={womenCommittee} />
          </div>
        </div>
      </section>
    </>
  );
};

export default Governance;
