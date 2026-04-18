import ScrollReveal from "./ScrollReveal";
import { CheckCircle } from "lucide-react";

const scopeItems = [
  "Agriculture Officer in State Department of Agriculture (TNPSC)",
  "Agriculture Field Officer in Banking Sector (IBPS)",
  "UPSC Exams like IAS, IPS, IFS and other equivalent posts",
  "Technical Assistant and Assistant Manager in Food Corporation of India (FCI)",
  "Technical Assistant Jobs in Central Warehousing Corporation (CWC) and State Warehousing Corporation (SWC)",
  "Young Professionals (YP) for several schemes in State and Central Government",
  "JRF in State / Central Government",
  "Field Officer - Tea Board, Coffee Board, Silk Board, Spices Board, Coir Board, Coconut Board, Tobacco Board",
  "Several Roles in Leading Seed, Fertilizer, Drip Irrigation, Tractor, Pesticide companies",
  "Farm Manager in Tea Estates, Coffee Estates",
  "Landscaping Designer in Private Companies",
  "Agri-Clinic",
  "Agriculture Consultancy",
  "Plant Protection Officer in Plant Quarantine, Ministry of Agriculture and Farmers Welfare",
  "Entrepreneurial Agri Business",
];

const ScopeSection = () => (
  <section id="scope" className="py-24 bg-muted/30">
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Career Opportunities
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-4">
            Scope
          </h2>
        </div>
      </ScrollReveal>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scopeItems.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.03}>
              <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ScopeSection;
