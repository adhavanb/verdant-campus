import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Sprout, Droplets, Sun, Layers } from "lucide-react";

const focus = [
  { icon: Sprout, title: "Agronomy", text: "Principles of crop production, cropping systems and sustainable land use." },
  { icon: Droplets, title: "Soil & Water", text: "Soil science, irrigation engineering and watershed management." },
  { icon: Sun, title: "Climate Resilience", text: "Adapting cultivation practices to changing weather patterns." },
  { icon: Layers, title: "Farm Systems", text: "Integrated farming systems for diversified, profitable holdings." },
];

const CropManagement = () => (
  <>
    <PageHero
      eyebrow="Department"
      title="Crop Management"
      subtitle="Building the science of growing — from seedbed preparation to post-harvest, with a focus on sustainability and yield."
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

export default CropManagement;
