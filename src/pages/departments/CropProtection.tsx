import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Bug, ShieldCheck, Microscope, Leaf } from "lucide-react";

const focus = [
  { icon: Bug, title: "Entomology", text: "Insect biology, pest dynamics and integrated pest management." },
  { icon: Microscope, title: "Plant Pathology", text: "Diagnosis and management of plant diseases caused by pathogens." },
  { icon: Leaf, title: "Nematology", text: "Soil-borne nematodes and their sustainable control strategies." },
  { icon: ShieldCheck, title: "IPM", text: "Eco-friendly, low-residue protection across the cropping cycle." },
];

const CropProtection = () => (
  <>
    <PageHero
      eyebrow="Department"
      title="Crop Protection"
      subtitle="Safeguarding harvests — diagnosing pests, pathogens and weeds with science-led, sustainable solutions."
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

export default CropProtection;
