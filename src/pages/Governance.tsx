import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Landmark, BookOpenCheck, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import heroImg from "@/assets/page-governance.jpg";
import { API_BASE_URL, getFullUrl } from "@/config";

const COLORS = ["bg-[#10B981]", "bg-[#8B5CF6]", "bg-[#F97316]", "bg-[#EC4899]"];

const MemberTable = ({ data }: { data: any[] }) => (
  <div className="overflow-x-auto rounded-2xl border border-border/60 bg-white/60 backdrop-blur-sm">
    <table className="w-full min-w-[500px]">
      <thead className="bg-agri-soft/60">
        <tr>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4 w-16">#</th>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4">Name</th>
          <th className="text-left text-xs tracking-[0.18em] uppercase font-bold text-agri-primary px-6 py-4">Designation</th>
        </tr>
      </thead>
      <tbody>
        {data.map((m, i) => (
          <tr key={m.id || i} className="border-t border-border/40 hover:bg-agri-soft/30 transition-colors">
            <td className="px-6 py-4 text-sm text-muted-foreground font-mono">{String(i + 1).padStart(2, "0")}</td>
            <td className="px-6 py-4 font-semibold text-agri-deep">{m.name}</td>
            <td className="px-6 py-4 text-muted-foreground">{m.designation}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Governance = () => {
  const [data, setData] = useState<any>({ advisory: [], council: [], bos: [], women: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/governance_api.php?section=all`)
      .then(res => res.json())
      .then(json => { setData(json); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const sections = [
    { id: "advisory", icon: Users, label: "Advisory Committee" },
    { id: "council", icon: Landmark, label: "Governing Council" },
    { id: "bos", icon: BookOpenCheck, label: "Board of Studies" },
    { id: "icc", icon: ShieldCheck, label: "Prevention of Women Sexual Harassment Committee" },
  ];

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <>
      <PageHero
        eyebrow="Leadership & Oversight"
        title="Governance"
        subtitle="The committees, councils and boards that uphold transparency, accountability and academic excellence at JKKMCAS."
        image={heroImg}
        quickLinks={sections.map((s) => ({ label: s.label, href: `#${s.id}` }))}
      />

      {/* Advisory Committee */}
      <section id="advisory" className="py-12 md:py-20 bg-gradient-to-b from-background to-agri-soft/20">
        <div className="container mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">Strategic Guidance</p>
            <h2 className="font-heading font-black text-2xl md:text-3xl lg:text-4xl text-agri-deep">Advisory Committee</h2>
          </motion.div>

          <div className="flex flex-col gap-8 lg:gap-12">
            {data.advisory.length === 0 && <p className="text-center text-muted-foreground py-10">No advisory members added yet.</p>}
            {data.advisory.map((m: any, i: number) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-6 md:gap-10 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-xl ring-4 ring-white/50">
                  <img
                    src={m.photo_url ? getFullUrl(m.photo_url) : `https://api.dicebear.com/7.x/initials/svg?seed=${m.name}`}
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`flex-1 p-6 md:p-10 rounded-[2rem] shadow-2xl text-white transition-all duration-500 hover:scale-[1.02] ${COLORS[i % COLORS.length]}`}>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{m.name}</h3>
                  <p className="text-white/90 font-medium text-sm md:text-base mb-6 border-b border-white/20 pb-4">{m.title}</p>
                  <p className="text-sm md:text-base leading-relaxed text-white/95 font-medium">{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Governing Council */}
      <section id="council" className="relative py-12 md:py-20 bg-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-10">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">Decision-Making Body</p>
            <h2 className="font-heading font-black text-2xl md:text-3xl lg:text-4xl text-agri-deep">Governing Council</h2>
          </motion.div>
          {data.council.length > 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <MemberTable data={data.council} />
            </motion.div>
          ) : (
            <p className="text-center py-8 text-muted-foreground italic">Council details will be updated soon.</p>
          )}
        </div>
      </section>

      {/* Board of Studies */}
      <section id="bos" className="relative py-12 md:py-24 bg-gradient-to-b from-agri-soft/30 to-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-10">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">Academic Welfare</p>
            <h2 className="font-heading font-black text-2xl md:text-3xl lg:text-4xl text-agri-deep">Board of Studies</h2>
          </motion.div>
          <div className="border border-border/60 rounded-2xl bg-white/70 backdrop-blur-sm px-6 shadow-[0_4px_20px_rgba(5,80,40,0.05)]">
            <div className="mb-6 space-y-3 py-6">
              <p className="text-sm text-muted-foreground leading-relaxed">The institution has constituted Board of Studies at College level to conduct meeting every year to discuss about the changes to be made in the implementation of curricula, teaching methodologies, practical evaluation, hands on training, experiential learning programme and allocation of optional subjects.</p>
              <p className="text-sm text-muted-foreground leading-relaxed">The Board of Studies proceedings are submitted to the Governing Council for further approval and providing required logistics.</p>
              <p className="text-sm font-semibold text-agri-deep mt-4">The Composition of the BoS is given below:</p>
            </div>
            {data.bos.length > 0 ? <MemberTable data={data.bos} /> : (
              <p className="text-center py-8 text-muted-foreground italic">Board of Studies details will be updated soon.</p>
            )}
          </div>
        </div>
      </section>

      {/* Women Committee */}
      <section id="icc" className="relative py-12 md:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-10">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">Welfare & Safety</p>
            <h2 className="font-heading font-black text-2xl md:text-3xl lg:text-4xl text-agri-deep">Prevention of Women Sexual Harassment Committee</h2>
          </motion.div>
          <div className="border border-border/60 rounded-2xl bg-white/70 backdrop-blur-sm px-6 shadow-[0_4px_20px_rgba(5,80,40,0.05)]">
            <div className="mb-6 space-y-3 py-6">
              <p className="text-sm text-muted-foreground leading-relaxed">Composition of the Committee for prevention of Sexual Harassment of Women at Workplace:</p>
            </div>
            {data.women.length > 0 ? <MemberTable data={data.women} /> : (
              <p className="text-center py-8 text-muted-foreground italic">Committee details will be updated soon.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Governance;
