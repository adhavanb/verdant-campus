import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-newsletter.jpg";

const issues = [
  { vol: "Vol. 11", date: "April 2026", title: "Sustainable Cropping Systems for Erode District" },
  { vol: "Vol. 10", date: "January 2026", title: "Voices of RAWE 2026 — Field Stories" },
  { vol: "Vol. 9", date: "October 2025", title: "Horticulture Frontier: TNAU Affiliation Special" },
  { vol: "Vol. 8", date: "July 2025", title: "Alumni in Agri-Business — A Decade in Review" },
];

const Newsletter = () => (
  <>
    <PageHero
      eyebrow="Newsletter"
      title="Stories from the field, every quarter."
      subtitle="Research highlights, student achievements and campus updates — curated and delivered as our quarterly publication."
      image={heroImg}
      quickLinks={[
        { label: "Latest Issue", href: "#latest" },
        { label: "Archives", href: "#archives" },
        { label: "Subscribe", href: "#subscribe" },
      ]}
    />

    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="space-y-4 max-w-3xl mx-auto">
        {issues.map((i) => (
          <a
            key={i.vol}
            href="#"
            className="card-premium p-7 flex items-center justify-between group"
          >
            <div>
              <span className="text-xs font-bold tracking-widest text-agri-leaf">{i.vol} · {i.date}</span>
              <h3 className="font-heading font-semibold text-xl text-agri-deep mt-2 group-hover:text-agri-primary transition-colors">{i.title}</h3>
            </div>
            <span className="text-agri-yellow font-bold text-sm whitespace-nowrap ml-4">Read →</span>
          </a>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default Newsletter;
