import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-about.jpg";
import {
  Users,
  Target,
  FileText,
  UserCheck,
  UserCog,
  User,
  Building2
} from "lucide-react";

const blocks = [
  {
    icon: Users,
    title: "Founder & Trustee",
    text: "The institution is established under the visionary leadership of the Founder and Trustee, dedicated to providing quality education and fostering excellence in agriculture.",
  },
  {
    icon: Target,
    title: "Vision & Mission",
    text: "To be a centre of excellence in agricultural education and research, empowering students with knowledge, innovation, and sustainable practices.",
  },
  {
    icon: FileText,
    title: "Approval Orders",
    text: "JKKMCAS is approved by the Indian Council of Agricultural Research (ICAR) and affiliated to Tamil Nadu Agricultural University (TNAU), ensuring academic standards and credibility.",
  },
  {
    icon: UserCheck,
    title: "Chairperson Message",
    text: "A message from the Chairperson reflecting the institution’s commitment to academic excellence, discipline, and holistic student development.",
  },
  {
    icon: UserCog,
    title: "Secretary Message",
    text: "Insights from the Secretary highlighting the vision, administration, and continuous growth of the institution.",
  },
  {
    icon: User,
    title: "Principal Message",
    text: "The Principal shares the academic direction, student-focused initiatives, and commitment towards quality education and research.",
  },
  {
    icon: Building2,
    title: "Governance",
    text: "The governance structure ensures transparency, accountability, and effective management through experienced leadership and academic bodies.",
  },
];

const About = () => {
  return (
    <>
      {/* HERO */}
      <PageHero
        eyebrow="About Us"
        title="Rooted in heritage. Growing the future."
        subtitle="A decade of cultivating excellence in agricultural science, research and rural transformation across Tamil Nadu and beyond."
        image={heroImg}
        quickLinks={[
          { label: "Founder & Trustee", href: "#founder-trustee" },
          { label: "Vision & Mission", href: "#vision-mission" },
          { label: "Approval Orders", href: "#approval-orders" },
          { label: "Chairperson Message", href: "#chairperson-message" },
          { label: "Secretary Message", href: "#secretary-message" },
          { label: "Principal Message", href: "#principal-message" },
          { label: "Governance", href: "#governance" },
        ]}
      />

      {/* CONTENT */}
      <section className="container mx-auto px-6 lg:px-10 py-24">
        <SectionReveal stagger className="grid md:grid-cols-2 gap-10">
          {blocks.map(({ icon: Icon, title, text }) => {
            const id = title
              .toLowerCase()
              .replace(/\s+/g, "-")
              .replace("&", "");

            return (
              <section key={title} id={id} className="scroll-mt-32">
                <div className="relative p-8 rounded-3xl backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border border-white/30 dark:border-slate-700/30 shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_60px_rgba(16,185,129,0.25)] transition-all duration-500 group overflow-hidden group-hover:-translate-y-2">

                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-emerald-400/20 via-green-300/20 to-teal-400/20 blur-xl" />

                  <div className="relative z-10">
                    {/* ICON */}
                    <div className="w-14 h-14 rounded-2xl bg-agri-soft text-agri-primary flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                      <Icon className="w-7 h-7" />
                    </div>

                    {/* TITLE */}
                    <h3 className="font-heading font-bold text-2xl mb-3 text-agri-deep">
                      {title}
                    </h3>

                    {/* TEXT */}
                    <p className="text-muted-foreground leading-relaxed">
                      {text}
                    </p>
                  </div>
                </div>
              </section>
            );
          })}
        </SectionReveal>
      </section>
    </>
  );
};

export default About;