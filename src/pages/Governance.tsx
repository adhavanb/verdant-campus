import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Landmark, BookOpenCheck, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PageHero from "@/components/PageHero";
import { supabase } from "@/integrations/supabase/client";
import heroImg from "@/assets/page-governance.jpg";

import m1 from "@/assets/member-1.jpg";
import m2 from "@/assets/member-2.jpg";
import m3 from "@/assets/member-3.jpg";
import m4 from "@/assets/member-4.jpg";

const DEFAULT_ADVISORY = [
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
];

const DEFAULT_COUNCIL = [
  { name: "Mrs. Kasturi Priya Krupakar Murali", role: "Chairperson", designation: "Secretary, AJKKSCT" },
  { name: "Dr. S. Krupakar Murali", role: "Member", designation: "Director of Research, AJKKSCT" },
  { name: "Dr. R. P. Murthy", role: "Member", designation: "M.B.B.S., Arakankottai" },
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
        {data?.map((m, i) => (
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
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPage() {
      const { data } = await supabase.from("pages").select("*").eq("slug", "governance").maybeSingle();
      if (data) setPage(data);
      setLoading(false);
    }
    fetchPage();
  }, []);

  if (loading) {
    return <div className="min-h-[70vh] flex items-center justify-center">Loading...</div>;
  }

  const body = page?.body || {};
  
  // Merge with defaults or provide empty arrays
  const advisory = body.advisory || DEFAULT_ADVISORY;
  const governingCouncil = body.governingCouncil || DEFAULT_COUNCIL;
  const boardOfStudies = body.boardOfStudies || [];
  const womenCommittee = body.womenCommittee || [];

  const sections = [
    { id: "advisory", icon: Users, label: "Advisory Committee" },
    { id: "council", icon: Landmark, label: "Governing Council" },
    { id: "bos", icon: BookOpenCheck, label: "Board of Studies" },
    { id: "icc", icon: ShieldCheck, label: "Prevention of Women Sexual Harassment Committee" },
  ];

  return (
    <>
      <PageHero
        eyebrow={page?.hero_eyebrow || "Leadership & Oversight"}
        title={page?.title || "Governance"}
        subtitle={page?.hero_subtitle || "The committees, councils and boards that uphold transparency, accountability and academic excellence at JKKMCAS."}
        image={page?.hero_image_url || heroImg}
        quickLinks={sections.map((s) => ({ label: s.label, href: `#${s.id}` }))}
      />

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
            {advisory?.map((m: any, i: number) => (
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
                <div className="flex-shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-xl ring-4 ring-white/50">
                  <img
                    src={m.image_url || m.img || m.photo_url || `https://api.dicebear.com/7.x/initials/svg?seed=${m.name}`}
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div 
                  className={`flex-1 p-6 md:p-10 rounded-[2rem] shadow-2xl text-white transition-all duration-500 hover:scale-[1.02] ${
                    i === 0 ? "bg-[#10B981]" : // Emerald
                    i === 1 ? "bg-[#8B5CF6]" : // Violet
                    i === 2 ? "bg-[#F97316]" : // Orange
                    "bg-[#EC4899]"             // Rose
                  }`}
                >
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{m.name}</h3>
                  <p className="text-white/90 font-medium text-sm md:text-base mb-6 border-b border-white/20 pb-4">
                    {m.title}
                  </p>
                  <p className="text-sm md:text-base leading-relaxed text-white/95 font-medium">
                    {m.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
          {governingCouncil.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <MemberTable data={governingCouncil} />
            </motion.div>
          )}
        </div>
      </section>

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
            {boardOfStudies.length > 0 ? (
              <MemberTable data={boardOfStudies} />
            ) : (
              <p className="text-center py-8 text-muted-foreground italic">Board of Studies details will be updated soon.</p>
            )}
          </div>
        </div>
      </section>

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
            {womenCommittee.length > 0 ? (
              <MemberTable data={womenCommittee} />
            ) : (
              <p className="text-center py-8 text-muted-foreground italic">Committee details will be updated soon.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Governance;
