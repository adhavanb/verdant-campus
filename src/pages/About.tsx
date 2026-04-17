import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-about.jpg";
import { Eye, Target, Users, Building2 } from "lucide-react";

const blocks = [
  { icon: Eye, title: "Overview", text: "JKKMCAS, established in 2014, is a premier ICAR-accredited institution committed to nurturing the next generation of agricultural scientists and leaders." },
  { icon: Target, title: "Vision & Mission", text: "To become a globally recognized centre of excellence in agricultural education, research, and outreach—rooted in tradition, driven by innovation." },
  { icon: Users, title: "Governance", text: "Guided by an experienced governing council, advisory committee, and board of studies that shape our academic and ethical direction." },
  { icon: Building2, title: "Administration", text: "A dedicated leadership team and administrative staff ensure seamless academic delivery and student welfare across our 113-acre campus." },
];

const About = () => (
  <>
    <PageHero
      eyebrow="About Us"
      title="Rooted in heritage. Growing the future."
      subtitle="A decade of cultivating excellence in agricultural science, research and rural transformation across Tamil Nadu and beyond."
      image={heroImg}
      quickLinks={[
        { label: "Overview", href: "#overview" },
        { label: "Vision & Mission", href: "#vision" },
        { label: "Governance", href: "#governance" },
        { label: "Administration", href: "#admin" },
      ]}
    />

    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="grid md:grid-cols-2 gap-8">
        {blocks.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="card-premium p-8 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-agri-soft text-agri-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
              <Icon className="w-7 h-7" />
            </div>
            <h3 className="font-heading font-bold text-2xl mb-3 text-agri-deep">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{text}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default About;
