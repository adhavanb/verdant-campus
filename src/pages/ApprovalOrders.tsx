import { motion } from "framer-motion";
import { FileText, Download, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/page-approval.jpg";

interface OrderDoc {
  title: string;
  subtitle: string;
  tag: string;
  href: string;
}

const orders: OrderDoc[] = [
  {
    tag: "G.O.",
    title: "Government Order",
    subtitle: "Official permission from the Government of Tamil Nadu authorising the establishment of the institution.",
    href: "/pdfs/government-order.pdf",
  },
  {
    tag: "MOU",
    title: "Memorandum of Understanding",
    subtitle: "Strategic agreement defining academic collaboration, research partnerships and shared resources.",
    href: "/pdfs/mou.pdf",
  },
  {
    tag: "AFFL.",
    title: "Affiliation Order",
    subtitle: "Formal affiliation issued by Tamil Nadu Agricultural University recognising the B.Sc. (Hons.) programme.",
    href: "/pdfs/affiliation.pdf",
  },
  {
    tag: "ICAR",
    title: "ICAR Approval",
    subtitle: "Indian Council of Agricultural Research accreditation confirming national-level academic standards.",
    href: "/pdfs/icar-approval.pdf",
  },
];

const ApprovalOrders = () => {
  return (
    <>
      <PageHero
        eyebrow="Compliance & Recognition"
        title="Approval Orders"
        subtitle="Authentic, verifiable documentation of every regulatory approval that powers our agricultural college."
        image={heroImg}
        quickLinks={orders.map((o) => ({ label: o.title, href: `#${o.tag.toLowerCase().replace(/\W/g, "-")}` }))}
      />

      <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-background via-agri-soft/30 to-background">
        {/* Soft floating shapes */}
        <div className="absolute top-20 -left-32 w-[28rem] h-[28rem] rounded-full bg-agri-leaf/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 -right-32 w-[28rem] h-[28rem] rounded-full bg-agri-yellow/10 blur-3xl pointer-events-none" />

        <div className="container relative mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Official Documents
            </p>
            <h2 className="font-heading font-black text-4xl lg:text-5xl text-agri-deep mb-4">
              Verified & Accredited
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
              Every order below is publicly accessible. Click any card to view or download the original PDF.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {orders.map((doc, i) => (
              <motion.a
                key={doc.tag}
                id={doc.tag.toLowerCase().replace(/\W/g, "-")}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative block rounded-3xl p-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(5,80,40,0.08)] hover:shadow-[0_24px_60px_rgba(5,80,40,0.18)] transition-shadow duration-500 overflow-hidden"
              >
                {/* Glow border on hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 1.5px hsl(var(--agri-leaf) / 0.45)" }}
                />
                {/* Decorative corner accent */}
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br from-agri-leaf/20 to-agri-yellow/10 blur-2xl group-hover:scale-150 transition-transform duration-700" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-agri-primary to-agri-leaf flex items-center justify-center shadow-lg shadow-agri-leaf/30">
                      <FileText className="w-6 h-6 text-white" strokeWidth={2.2} />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.18em] px-2.5 py-1 rounded-full bg-agri-soft text-agri-primary">
                      {doc.tag}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-agri-deep mb-2 leading-tight">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 min-h-[60px]">
                    {doc.subtitle}
                  </p>

                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-agri-primary group-hover:text-agri-leaf transition-colors">
                    View PDF
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Need a specific document not listed here?
            </p>
            <Button variant="outline" className="rounded-full border-agri-primary/30 hover:bg-agri-primary hover:text-white">
              <Download className="w-4 h-4" />
              Request Document
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ApprovalOrders;
