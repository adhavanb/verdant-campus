import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Dna, FlaskConical, GitBranch, Wheat } from "lucide-react";

const focus = [
  { icon: Dna, title: "Genetics", text: "Mendelian and molecular genetics underpinning modern plant breeding." },
  { icon: GitBranch, title: "Plant Breeding", text: "Hybridisation, selection and varietal development for higher yields." },
  { icon: FlaskConical, title: "Biotechnology", text: "Tissue culture, marker-assisted selection and genome editing." },
  { icon: Wheat, title: "Seed Science", text: "Seed production, certification, storage and quality control." },
];

const CropImprovement = () => (
  <>
    <PageHero
      eyebrow="Department"
      title="Crop Improvement"
      subtitle="Engineering tomorrow's varieties — combining classical breeding with cutting-edge biotechnology."
      image={heroImg}
      quickLinks={focus.map((f) => ({ label: f.title, href: `#${f.title.toLowerCase().replace(/\W/g, "-")}` }))}
    />
    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {focus.map(({ icon: Icon, title, text }) => (
          <div key={title} id={title.toLowerCase().replace(/\W/g, "-")} className="card-premium p-7 scroll-mt-28">
            <Icon className="w-8 h-8 text-agri-leaf mb-4" />
            <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default CropImprovement;
