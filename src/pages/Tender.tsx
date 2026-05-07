import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-tender.jpg";
import { FileText, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Tender = { id: string; ref_no: string | null; title: string; deadline: string | null; status: string; file_url: string | null };

const Tender = () => {
  const [tenders, setTenders] = useState<Tender[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.from("tenders").select("*").order("posted_at", { ascending: false }).then(({ data, error }) => {
      if (error) setError(error.message);
      else setTenders(data as Tender[]);
    });
  }, []);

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
