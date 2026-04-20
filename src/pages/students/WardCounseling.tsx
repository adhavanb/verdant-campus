import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { Heart, UserCheck, MessageCircle, Calendar } from "lucide-react";

const features = [
  { icon: UserCheck, title: "Faculty Mentor", text: "Each student is paired with a dedicated faculty advisor for academic and personal guidance." },
  { icon: MessageCircle, title: "Open Dialogue", text: "Confidential, judgement-free conversations on academic stress, career and wellbeing." },
  { icon: Calendar, title: "Regular Reviews", text: "Monthly one-on-one meetings to track progress and address concerns early." },
  { icon: Heart, title: "Parent Connect", text: "Quarterly parent-teacher interactions keep families informed and involved." },
];

const WardCounseling = () => (
  <>
    <PageHero
      eyebrow="Students Corner"
      title="Ward Counseling"
      subtitle="A personalised mentoring system pairing every student with a faculty advisor — for academics, career and life."
      image={heroImg}
      quickLinks={features.map((f) => ({ label: f.title, href: `#${f.title.toLowerCase().replace(/\W/g, "-")}` }))}
    />
    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="grid sm:grid-cols-2 gap-6">
        {features.map(({ icon: Icon, title, text }) => (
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

export default WardCounseling;
