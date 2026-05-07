import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-newsletter.jpg";

type Issue = { id: string; title: string; vol_label: string | null; issue_date: string | null; pdf_url: string | null; summary: string | null };

const MOCK_ISSUES: Issue[] = [
  { id: "1", title: "Annual Research Highlights", vol_label: "Vol. 12", issue_date: "2026-04-01", pdf_url: null, summary: "Highlights from a year of research, fieldwork and student innovations." },
  { id: "2", title: "Student Field Visit Recap", vol_label: "Vol. 11", issue_date: "2026-01-10", pdf_url: null, summary: "A recap of cross-state agronomy field visits and learnings." },
  { id: "3", title: "Faculty Innovations 2025", vol_label: "Vol. 10", issue_date: "2025-10-05", pdf_url: null, summary: "New methods, papers and patents from JKKMCAS faculty." },
];

const Newsletter = () => {
  const [issues] = useState<Issue[] | null>(MOCK_ISSUES);
  const [error] = useState<string | null>(null);

  return (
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
        {issues === null && !error && <p className="text-center text-muted-foreground">Loading…</p>}
        {error && <p className="text-center text-destructive">Failed to load issues.</p>}
        {issues && issues.length === 0 && <p className="text-center text-muted-foreground">No issues yet.</p>}
        <SectionReveal stagger className="space-y-4 max-w-3xl mx-auto">
          {issues?.map((i) => (
            <a
              key={i.id}
              href={i.pdf_url ?? "#"}
              target={i.pdf_url ? "_blank" : undefined}
              rel="noreferrer"
              className="card-premium p-7 flex items-center justify-between group"
            >
              <div>
                <span className="text-xs font-bold tracking-widest text-agri-leaf">
                  {i.vol_label} {i.issue_date && `· ${new Date(i.issue_date).toLocaleDateString(undefined, { month: "long", year: "numeric" })}`}
                </span>
                <h3 className="font-heading font-semibold text-xl text-agri-deep mt-2 group-hover:text-agri-primary transition-colors">{i.title}</h3>
                {i.summary && <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{i.summary}</p>}
              </div>
              <span className="text-agri-yellow font-bold text-sm whitespace-nowrap ml-4">Read →</span>
            </a>
          ))}
        </SectionReveal>
      </section>
    </>
  );
};

export default Newsletter;
