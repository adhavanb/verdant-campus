import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import heroImg from "@/assets/page-tender.jpg";
import { API_BASE_URL, getFullUrl } from "@/config";

const ApprovalOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/approval_orders_api.php`)
      .then(res => res.json())
      .then(data => { setOrders(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Official Documents"
        title="Verified & Accredited"
        subtitle="Every order below is publicly accessible. Click any card to view or download the original PDF."
        image={heroImg}
        quickLinks={orders.map((o) => ({
          label: o.tag,
          href: `#doc-${o.id}`,
        }))}
      />

      <section className="relative py-24 lg:py-32 overflow-hidden bg-background">
        <div className="container relative mx-auto px-6 lg:px-10">

          {loading ? (
            <div className="text-center py-20 text-muted-foreground">Loading documents...</div>
          ) : orders.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No documents available yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {orders.map((doc, i) => (
                <motion.a
                  key={doc.id}
                  id={`doc-${doc.id}`}
                  href={doc.file_url ? getFullUrl(doc.file_url) : "#"}
                  target={doc.file_url ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group relative block rounded-3xl p-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(5,80,40,0.08)] hover:shadow-[0_24px_60px_rgba(5,80,40,0.18)] transition-shadow duration-500 overflow-hidden ${!doc.file_url ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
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

                    <div className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${doc.file_url ? 'text-agri-primary group-hover:text-agri-leaf' : 'text-slate-400'}`}>
                      {doc.file_url ? 'View PDF' : 'Coming Soon'}
                      {doc.file_url && <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}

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
