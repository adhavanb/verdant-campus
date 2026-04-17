import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { Briefcase, Award, Shield, Heart, Link2, MessageSquare } from "lucide-react";

const corners = [
  { icon: Briefcase, title: "Placement Cell", text: "Industry connect with leading agri-businesses, banks and government bodies." },
  { icon: Award, title: "Scholarship", text: "Merit and need-based scholarships from state, central and trust schemes." },
  { icon: Shield, title: "Anti-Ragging", text: "Zero-tolerance policy with active 24×7 monitoring and student support." },
  { icon: Heart, title: "Ward Counseling", text: "Personalised mentoring system pairing every student with a faculty advisor." },
  { icon: Link2, title: "Study Link", text: "Curated digital resources, e-libraries and learning material portals." },
  { icon: MessageSquare, title: "Feedback", text: "Continuous improvement loop driven by student voices and surveys." },
];

const Students = () => (
  <>
    <PageHero
      eyebrow="Students Corner"
      title="Where ambition meets opportunity."
      subtitle="A holistic ecosystem of placements, scholarships, mentorship and wellbeing — designed to help every student thrive."
      image={heroImg}
      quickLinks={[
        { label: "Placement Cell", href: "#placement" },
        { label: "Scholarship", href: "#scholarship" },
        { label: "Anti-Ragging", href: "#anti-ragging" },
        { label: "Feedback", href: "#feedback" },
      ]}
    />

    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {corners.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card-premium p-7">
            <Icon className="w-8 h-8 text-agri-leaf mb-4" />
            <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default Students;
