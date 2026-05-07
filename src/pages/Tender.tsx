import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-tender.jpg";
import { FileText, Download } from "lucide-react";

type Tender = { id: string; ref_no: string | null; title: string; deadline: string | null; status: string; file_url: string | null };

const MOCK_TENDERS: Tender[] = [
  { id: "1", ref_no: "JKK/2026/04", title: "Lab equipment supply", deadline: "2026-05-30", status: "open", file_url: null },
  { id: "2", ref_no: "JKK/2026/03", title: "Hostel furniture procurement", deadline: "2026-05-15", status: "open", file_url: null },
  { id: "3", ref_no: "JKK/2026/02", title: "Library books refresh", deadline: "2026-04-01", status: "closed", file_url: null },
];

const Tender = () => {
  const [tenders] = useState<Tender[] | null>(MOCK_TENDERS);
  const [error] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Tender"
        title="Procurement & public notices."
        subtitle="Active tender invitations, eligibility criteria and bid submission procedures published transparently for vendors and partners."
        image={heroImg}
        quickLinks={[
          { label: "Active Tenders", href: "#active" },
          { label: "Archive", href: "#archive" },
          { label: "Guidelines", href: "#guidelines" },
        ]}
      />

      <section className="container mx-auto px-6 lg:px-10 py-24">
        {tenders === null && !error && <p className="text-center text-muted-foreground">Loading tenders…</p>}
        {error && <p className="text-center text-destructive">Failed to load tenders.</p>}
        {tenders && tenders.length === 0 && (
          <p className="text-center text-muted-foreground">No tenders posted at the moment.</p>
        )}
        <SectionReveal stagger className="space-y-3 max-w-4xl mx-auto">
          {tenders?.map((t) => (
            <div key={t.id} className="card-premium p-6 flex items-center gap-5">
              <FileText className="w-8 h-8 text-agri-leaf flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground">{t.ref_no}</p>
                <h3 className="font-heading font-semibold text-lg text-agri-deep truncate">{t.title}</h3>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-muted-foreground">Deadline</p>
                <p className="font-semibold text-sm text-agri-deep">{t.deadline ?? "—"}</p>
              </div>
              {t.file_url && (
                <a href={t.file_url} target="_blank" rel="noreferrer" className="text-agri-leaf hover:text-agri-primary" aria-label="Download">
                  <Download className="w-5 h-5" />
                </a>
              )}
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  t.status === "open" ? "bg-agri-soft text-agri-primary" : "bg-muted text-muted-foreground"
                }`}
              >
                {t.status === "open" ? "Open" : "Closed"}
              </span>
            </div>
          ))}
        </SectionReveal>
      </section>
    </>
  );
};

export default Tender;
