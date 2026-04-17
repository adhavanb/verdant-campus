import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-campus.jpg";

const facilities = ["Farm", "Lab Facility", "Hostel", "Library", "Exam Cell", "Internet Facility", "Play Ground", "Transport"];

const Campus = () => (
  <>
    <PageHero
      eyebrow="Campus Life"
      title="A 113-acre canvas for curiosity."
      subtitle="From experimental farms to vibrant student activities — campus life at JKKMCAS is built for discovery, growth and belonging."
      image={heroImg}
      quickLinks={[
        { label: "Facilities", href: "#facilities" },
        { label: "Activities", href: "#activities" },
        { label: "JKKMCAS in Media", href: "#media" },
        { label: "Videos", href: "#videos" },
      ]}
    />

    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-10">Facilities</h2>
      </SectionReveal>
      <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {facilities.map((f) => (
          <div
            key={f}
            className="aspect-square rounded-3xl bg-gradient-to-br from-agri-soft to-card border border-border flex items-center justify-center text-center p-4 hover:border-agri-leaf hover:shadow-[0_12px_40px_hsl(var(--agri-leaf)/0.25)] transition-all duration-500"
          >
            <span className="font-heading font-bold text-lg text-agri-deep">{f}</span>
          </div>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default Campus;
