import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-tender.jpg";
import { FileText } from "lucide-react";

const tenders = [
  { id: "JKKMCAS/2026/04", title: "Supply of Laboratory Equipment", deadline: "30 Apr 2026", status: "Open" },
  { id: "JKKMCAS/2026/03", title: "Hostel Renovation Works — Phase II", deadline: "22 Apr 2026", status: "Open" },
  { id: "JKKMCAS/2026/02", title: "Annual Maintenance — IT Infrastructure", deadline: "10 Mar 2026", status: "Closed" },
];

const Tender = () => (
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
      <SectionReveal stagger className="space-y-3 max-w-4xl mx-auto">
        {tenders.map((t) => (
          <div key={t.id} className="card-premium p-6 flex items-center gap-5">
            <FileText className="w-8 h-8 text-agri-leaf flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold tracking-widest text-muted-foreground">{t.id}</p>
              <h3 className="font-heading font-semibold text-lg text-agri-deep truncate">{t.title}</h3>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-muted-foreground">Deadline</p>
              <p className="font-semibold text-sm text-agri-deep">{t.deadline}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                t.status === "Open"
                  ? "bg-agri-soft text-agri-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {t.status}
            </span>
          </div>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default Tender;
