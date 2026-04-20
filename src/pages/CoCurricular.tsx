import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Music, Trophy, Users, Mic, Palette, Globe } from "lucide-react";

const activities = [
  { icon: Trophy, title: "Sports & Athletics", text: "Inter-college tournaments in cricket, volleyball, kabaddi and athletics." },
  { icon: Music, title: "Cultural Club", text: "Music, dance and drama performances during campus festivals." },
  { icon: Users, title: "NSS & NCC", text: "Community service, leadership training and national integration." },
  { icon: Mic, title: "Literary Club", text: "Debates, quizzes, essay writing and public speaking events." },
  { icon: Palette, title: "Arts & Crafts", text: "Photography, painting and creative expression workshops." },
  { icon: Globe, title: "Eco Club", text: "Environment awareness drives, tree planting and sustainability projects." },
];

const CoCurricular = () => (
  <>
    <PageHero
      eyebrow="Academics"
      title="Co-curricular Activities"
      subtitle="Beyond the classroom — clubs, sports and cultural pursuits that shape well-rounded agricultural professionals."
      image={heroImg}
      quickLinks={activities.map((a) => ({ label: a.title, href: `#${a.title.toLowerCase().replace(/\W/g, "-")}` }))}
    />
    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map(({ icon: Icon, title, text }) => (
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

export default CoCurricular;
