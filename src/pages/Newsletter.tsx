import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-newsletter.jpg";
import { API_BASE_URL, getFullUrl } from "@/config";
import { FileDown, Calendar, BookOpen } from "lucide-react";

const QUARTER_ORDER = ["Jan - Mar", "Apr - June", "Apr - Sep", "July - Sep", "Oct - Dec"];

const Newsletter = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/newsletter_api.php`)
      .then(res => res.json())
      .then(data => {
        setItems(data.filter((n: any) => n.status === "Published"));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Group by year
  const grouped: Record<string, any[]> = {};
  items.forEach(item => {
    if (!grouped[item.year]) grouped[item.year] = [];
    grouped[item.year].push(item);
  });

  // Sort years descending
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  // For each year, get the quarters that exist and sort them
  const getQuartersSorted = (yearItems: any[]) => {
    return yearItems.sort((a: any, b: any) => {
      const ai = QUARTER_ORDER.indexOf(a.quarter);
      const bi = QUARTER_ORDER.indexOf(b.quarter);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
  };

  // Standard 4 quarters for grid layout
  const STD_QUARTERS = ["Jan - Mar", "Apr - June", "July - Sep", "Oct - Dec"];

  return (
    <>
      <PageHero
        eyebrow="Newsletter"
        title="Stories from the field, every quarter."
        subtitle="Research highlights, student achievements and campus updates."
        image={heroImg}
        quickLinks={[
          { label: "Archives", href: "#archives" },
        ]}
      />

      <section id="archives" className="container mx-auto px-6 lg:px-10 py-24">
        <SectionReveal>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-agri-soft flex items-center justify-center text-agri-green shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-agri-deep">Newsletter Archives</h2>
          </div>
        </SectionReveal>

        {loading ? (
          <div className="py-20 text-center text-muted-foreground">Loading newsletters...</div>
        ) : items.length === 0 ? (
          <div className="py-20 text-center text-muted-foreground">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-slate-300" />
            <p>No newsletters published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Header Row */}
            <div className="hidden md:grid grid-cols-[100px_1fr_1fr_1fr_1fr] gap-3 px-4">
              <div></div>
              {STD_QUARTERS.map(q => (
                <div key={q} className="text-xs font-bold text-agri-primary/60 uppercase tracking-wider text-center">{q}</div>
              ))}
            </div>

            {/* Year Rows */}
            {years.map(year => {
              const yearItems = grouped[year];
              // Check for special combined quarters (like "Apr - Sep")
              const hasSpecial = yearItems.some((it: any) => !STD_QUARTERS.includes(it.quarter));

              return (
                <SectionReveal key={year}>
                  <div className="grid grid-cols-1 md:grid-cols-[100px_1fr_1fr_1fr_1fr] gap-3 items-center p-4 rounded-2xl border border-border/60 hover:bg-agri-soft/10 transition-colors group">
                    <div className="font-heading text-3xl font-bold text-agri-deep/30 group-hover:text-agri-green transition-colors text-center">
                      {year}
                    </div>

                    {hasSpecial ? (
                      // Special layout for years with non-standard quarters
                      <div className="md:col-span-4 flex flex-wrap gap-3">
                        {getQuartersSorted(yearItems).map((issue: any) => (
                          <QuarterCell key={issue.id} issue={issue} />
                        ))}
                      </div>
                    ) : (
                      // Standard 4-column grid
                      STD_QUARTERS.map(q => {
                        const issue = yearItems.find((it: any) => it.quarter === q);
                        return (
                          <div key={q}>
                            {issue ? (
                              <QuarterCell issue={issue} />
                            ) : (
                              <div className="px-4 py-3 rounded-xl bg-muted/20 border border-border/30 text-center">
                                <span className="text-xs text-muted-foreground/30 font-medium">&nbsp;</span>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
};

function QuarterCell({ issue }: { issue: any }) {
  // Priority: pdf_url > external_link > cover_url
  const link = issue.pdf_url
    ? getFullUrl(issue.pdf_url)
    : issue.external_link
    ? issue.external_link
    : issue.cover_url
    ? getFullUrl(issue.cover_url)
    : null;

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-border shadow-sm hover:border-agri-leaf hover:shadow-md transition-all group/issue"
      >
        <span className="text-sm font-bold text-agri-deep group-hover/issue:text-agri-green">{issue.quarter}</span>
        <FileDown className="w-4 h-4 text-muted-foreground group-hover/issue:text-agri-leaf" />
      </a>
    );
  }
  return (
    <div className="px-4 py-3 rounded-xl bg-muted/30 border border-border/40 text-center">
      <span className="text-sm font-medium text-muted-foreground/50">{issue.quarter}</span>
    </div>
  );
}

export default Newsletter;
