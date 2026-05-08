import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-tender.jpg";
import { FileText, Download, Calendar } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";

const Tender = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/tender_api.php`)
      .then(res => res.json())
      .then(data => { setItems(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHero 
        slug="tender"
        eyebrow="Tender" title="Procurement & public notices."
        subtitle="Active tender invitations, eligibility criteria and bid submission procedures."
        image={heroImg}
        quickLinks={[
          { label: "View Tenders", href: "#tenders-list" },
        ]} />

      <section id="tenders-list" className="container mx-auto px-6 lg:px-10 py-24">
        <SectionReveal>
          <h2 className="font-heading text-3xl font-bold text-agri-deep mb-8">Tenders & Notices</h2>
        </SectionReveal>
        
        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : items.length === 0 ? (
          <p className="text-muted-foreground text-lg">No tenders available at the moment. Check back later.</p>
        ) : (
          <SectionReveal stagger className="space-y-4 max-w-4xl mx-auto">
            {items.map(t => <TenderCard key={t.id} t={t} />)}
          </SectionReveal>
        )}
      </section>
    </>
  );
};

function TenderCard({ t }: { t: any }) {
  return (
    <div className="card-premium p-6 flex flex-col md:flex-row md:items-center gap-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-agri-soft/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
      <div className="w-14 h-14 rounded-2xl bg-agri-soft flex items-center justify-center shrink-0 shadow-inner group-hover:bg-agri-green/10 transition-colors">
        <FileText className="w-7 h-7 text-agri-green" />
      </div>
      <div className="flex-1 min-w-0 relative z-10">
        <h3 className="font-heading font-bold text-lg text-agri-deep mb-1 leading-tight">{t.title || t.description}</h3>
        {t.description && t.title && <p className="text-sm text-muted-foreground mb-2">{t.description}</p>}
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          {t.opening_date && <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-agri-leaf" /> Open: {t.opening_date}</div>}
          {t.closing_date && <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-rose-500" /> Close: {t.closing_date}</div>}
          {t.ref && <div className="text-slate-400">Ref: {t.ref}</div>}
        </div>
      </div>
      <div className="flex items-center gap-4 relative z-10">
        {t.file_url && (
          <a href={getFullUrl(t.file_url)} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-agri-deep text-white text-sm font-bold hover:bg-agri-primary transition-colors shadow-lg shadow-agri-deep/20">
            <Download className="w-4 h-4" /> Download
          </a>
        )}
        <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold ${t.status === "Open" ? "bg-agri-soft text-agri-primary" : "bg-muted text-muted-foreground"}`}>
          {t.status}
        </span>
      </div>
    </div>
  );
}

export default Tender;
