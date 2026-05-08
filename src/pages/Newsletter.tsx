import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-newsletter.jpg";
import { newsletterData } from "@/data/siteData";
import { FileDown, Calendar } from "lucide-react";

const Newsletter = () => (
  <>
    <PageHero eyebrow="Newsletter" title="Stories from the field, every quarter."
      subtitle="Research highlights, student achievements and campus updates."
      image={heroImg}
      quickLinks={[
        { label: "Archives", href: "#archives" },
        { label: "Subscribe", href: "#subscribe" },
      ]} />
    
    <section id="archives" className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal>
        <div className="flex items-center gap-4 mb-12">
           <div className="w-12 h-12 rounded-xl bg-agri-soft flex items-center justify-center text-agri-green shrink-0">
             <Calendar className="w-6 h-6" />
           </div>
           <h2 className="font-heading text-3xl font-bold text-agri-deep">Newsletter Archives</h2>
        </div>
      </SectionReveal>

      <div className="space-y-6">
        {newsletterData.map((yearGroup) => (
          <SectionReveal key={yearGroup.year} className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 items-center p-4 rounded-2xl border border-border/60 hover:bg-agri-soft/10 transition-colors group">
            <div className="font-heading text-3xl font-bold text-agri-deep/30 group-hover:text-agri-green transition-colors">
              {yearGroup.year}
            </div>
            <div className="flex flex-wrap gap-3">
              {yearGroup.issues.map((issue, idx) => (
                <div key={idx} className="flex-1 min-w-[140px]">
                  {issue.pdfUrl ? (
                    <a 
                      href={issue.pdfUrl} 
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-border shadow-sm hover:border-agri-leaf hover:shadow-md transition-all group/issue"
                    >
                      <span className="text-sm font-bold text-agri-deep group-hover/issue:text-agri-green">{issue.quarter}</span>
                      <FileDown className="w-4 h-4 text-muted-foreground group-hover/issue:text-agri-leaf" />
                    </a>
                  ) : (
                    <div className="px-4 py-3 rounded-xl bg-muted/30 border border-border/40 text-muted-foreground/40 text-sm font-medium cursor-not-allowed">
                      {issue.quarter}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  </>
);

export default Newsletter;
