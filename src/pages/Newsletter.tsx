import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-newsletter.jpg";

const ISSUES = [
  { id: "1", title: "Annual Research Highlights", vol_label: "Vol. 12", issue_date: "2026-04-01", pdf_url: "#", summary: "Breakthrough research in sustainable agriculture, plant breeding and IPM." },
  { id: "2", title: "Student Field Visit Recap", vol_label: "Vol. 11", issue_date: "2026-01-15", pdf_url: "#", summary: "Experiential learning across organic farms and research stations." },
  { id: "3", title: "Faculty Innovations 2025", vol_label: "Vol. 10", issue_date: "2025-10-10", pdf_url: "#", summary: "Featuring patents, publications and award-winning faculty work." },
];

const Newsletter = () => (
  <>
    <PageHero eyebrow="Newsletter" title="Stories from the field, every quarter."
      subtitle="Research highlights, student achievements and campus updates."
      image={heroImg}
      quickLinks={[
        { label: "Latest Issue", href: "#latest" },
        { label: "Archives", href: "#archives" },
        { label: "Subscribe", href: "#subscribe" },
      ]} />
    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="space-y-4 max-w-3xl mx-auto">
        {ISSUES.map((i) => (
          <a key={i.id} href={i.pdf_url} className="card-premium p-7 flex items-center justify-between group">
            <div>
              <span className="text-xs font-bold tracking-widest text-agri-leaf">
                {i.vol_label} · {new Date(i.issue_date).toLocaleDateString(undefined, { month: "long", year: "numeric" })}
              </span>
              <h3 className="font-heading font-semibold text-xl text-agri-deep mt-2 group-hover:text-agri-primary transition-colors">{i.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{i.summary}</p>
            </div>
            <span className="text-agri-yellow font-bold text-sm whitespace-nowrap ml-4">Read →</span>
          </a>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default Newsletter;
