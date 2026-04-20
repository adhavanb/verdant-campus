import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Users, LineChart, BookOpen, Handshake } from "lucide-react";

const focus = [
  { icon: LineChart, title: "Agri Economics", text: "Farm economics, marketing, finance and agribusiness management." },
  { icon: Users, title: "Extension Education", text: "Transferring research to farmers through structured outreach." },
  { icon: BookOpen, title: "Rural Sociology", text: "Understanding rural communities, behaviour and adoption patterns." },
  { icon: Handshake, title: "Statistics", text: "Quantitative methods for designing and analysing field experiments." },
];

const SocialScience = () => (
  <>
    <PageHero
      eyebrow="Department"
      title="Social Science"
      subtitle="Where agriculture meets society — economics, extension, statistics and rural development."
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

export default SocialScience;
