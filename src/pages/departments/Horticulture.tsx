import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Apple, Flower2, TreePine, Trees } from "lucide-react";

const focus = [
  { icon: Apple, title: "Pomology", text: "Cultivation of tropical, sub-tropical and temperate fruit crops." },
  { icon: Flower2, title: "Floriculture", text: "Commercial flower production, landscaping and post-harvest handling." },
  { icon: TreePine, title: "Olericulture", text: "Vegetable science covering protected and open-field cultivation." },
  { icon: Trees, title: "Plantation Crops", text: "Spices, medicinal and aromatic plants of economic importance." },
];

const Horticulture = () => (
  <>
    <PageHero
      eyebrow="Department"
      title="Horticulture"
      subtitle="From orchards to ornamentals — building expertise across fruits, vegetables, flowers and plantation crops."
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

export default Horticulture;
