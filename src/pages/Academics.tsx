import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { API_BASE_URL } from "@/config";
import { academicsData } from "@/data/academicsData";
import { FileText, ClipboardList, CheckCircle2, BookOpen, AlertCircle, FlaskConical, Target, GraduationCap } from "lucide-react";

export default function Academics() {
  const [pages, setPages] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/academic_api.php`)
      .then(res => res.json())
      .then(res => {
        if (res.status && res.data) {
          const mapped = res.data.reduce((acc: any, page: any) => {
            acc[page.page_key] = page;
            return acc;
          }, {});
          setPages(mapped);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const parseBlocks = (content: any) => {
    if (Array.isArray(content)) return content;
    try {
      const parsed = JSON.parse(content);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
    } catch {
      return null;
    }
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-agri-soft border-t-agri-leaf rounded-full animate-spin mb-4" />
      <p className="text-agri-deep font-bold tracking-widest uppercase text-[10px]">Loading Academics...</p>
    </div>
  );

  return (
    <>
      <PageHero
        slug="academics"
        eyebrow="Academics"
        title={pages.programmes?.title || "A curriculum cultivated for tomorrow."}
        subtitle="Four-year UG programmes designed around ICAR & TNAU standards, balancing rigorous coursework with experiential learning."
        image={heroImg}
        quickLinks={[
          { label: "Admission", href: "#admission" },
          { label: "Syllabus", href: "#syllabus" },
          { label: "Exam Cell", href: "#exam" },
        ]}
      />

      <section className="container mx-auto px-6 lg:px-10 py-12 md:py-24 space-y-16 md:space-y-28">
        
        {/* PROGRAMMES */}
        {(() => {
          const blocks = parseBlocks(pages.programmes?.content) || academicsData.programmes;
          return (
            <SectionReveal>
              <div>
                <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-agri-deep mb-10">{pages.programmes?.title || "Programmes"}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {blocks.map((b: any, i: number) => (
                    <div key={i} className="card-premium p-6 sm:p-10 h-full hover:border-agri-soft transition-all group">
                      <div className="w-12 h-12 rounded-2xl bg-agri-soft flex items-center justify-center text-agri-leaf mb-6 group-hover:scale-110 transition-transform">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold mb-3 text-agri-deep">{b.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{b.body || b.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          );
        })()}

        {/* ADMISSION */}
        {(() => {
          const blocks = parseBlocks(pages.admission?.content);
          const finalBlocks = blocks || [
            { title: "Admission Procedure", body: academicsData.admission.procedure },
            { title: "Application & Fees", body: academicsData.admission.application.join("\n\n") + "\n\n" + academicsData.admission.fees },
            { title: "Eligibility", body: academicsData.admission.eligibility.map(e => `${e.group}: ${e.subjects}`).join("\n\n") },
            { title: "Qualifying Marks", body: academicsData.admission.qualifyingMarks.map(m => `${m.cat}: ${m.desc}`).join("\n\n") }
          ];

          return (
            <SectionReveal>
              <div id="admission" className="scroll-mt-28">
                <div className="mb-12">
                  <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Join Us</p>
                  <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-agri-deep">{pages.admission?.title || "Admission"}</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="col-span-1 lg:col-span-7 space-y-12">
                    {finalBlocks.slice(0, 2).map((b: any, i: number) => (
                      <div key={i} className="space-y-4">
                        <h3 className="text-2xl font-heading font-bold text-agri-deep flex items-center gap-3">
                          {i === 0 ? <FileText className="w-6 h-6 text-agri-leaf" /> : <ClipboardList className="w-6 h-6 text-agri-leaf" />}
                          {b.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
                          {b.body}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="col-span-1 lg:col-span-5">
                    <div className="bg-agri-soft/20 border border-agri-soft rounded-[2.5rem] p-6 sm:p-10 shadow-sm sticky top-28">
                      {finalBlocks.slice(2).map((b: any, i: number) => (
                        <div key={i} className={i > 0 ? "mt-10 pt-10 border-t border-agri-soft/50" : ""}>
                          <h3 className="text-xl font-heading font-bold text-agri-deep mb-6 flex items-center gap-3">
                            {i === 0 ? <CheckCircle2 className="w-6 h-6 text-agri-leaf" /> : <Target className="w-6 h-6 text-agri-leaf" />}
                            {b.title}
                          </h3>
                          <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line font-medium">
                            {b.body}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SectionReveal>
          );
        })()}

        {/* SYLLABUS */}
        {(() => {
          const blocks = parseBlocks(pages.syllabus?.content);
          return (
            <SectionReveal>
              <div id="syllabus" className="scroll-mt-28">
                <div className="mb-10 text-center max-w-3xl mx-auto">
                  <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Curriculum</p>
                  <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-agri-deep mb-6">{pages.syllabus?.title || academicsData.syllabus.title}</h2>
                  <div className="text-muted-foreground">
                    {blocks ? blocks[0]?.body : "The curriculum is strictly followed as per TNAU standards."}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-12">
                  {(blocks ? ['I Semester', 'II Semester', 'III Semester', 'IV Semester', 'V Semester', 'VI Semester', 'VII Semester', 'VIII Semester'] : academicsData.syllabus.semesters.slice(0, 8)).map((sem) => (
                    <div key={sem} className="flex items-center gap-4 p-6 rounded-2xl border border-slate-100 bg-white hover:border-agri-leaf hover:shadow-xl transition-all duration-500 group cursor-default">
                      <div className="w-10 h-10 rounded-full bg-agri-soft/50 group-hover:bg-agri-soft flex items-center justify-center shrink-0 transition-all">
                        <BookOpen className="w-4 h-4 text-agri-leaf" />
                      </div>
                      <span className="font-heading font-bold text-agri-deep text-sm leading-tight group-hover:text-agri-leaf transition-colors">{sem}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          );
        })()}

        {/* EXAM CELL */}
        {(() => {
          const blocks = parseBlocks(pages['exam-cell']?.content);
          const finalBlocks = blocks || academicsData.examCell.sections.map(s => ({ title: s.title, body: s.rules.join("\n\n") }));

          return (
            <SectionReveal>
              <div id="exam" className="scroll-mt-28 mb-12">
                <div className="mb-12">
                  <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Assessment</p>
                  <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-agri-deep mb-4">{pages['exam-cell']?.title || "Exam Cell"}</h2>
                  <p className="text-muted-foreground max-w-2xl">
                    {blocks ? blocks[0]?.body : academicsData.examCell.intro}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {finalBlocks.map((b: any, i: number) => (
                    <div key={i} className={`p-8 rounded-[2rem] border transition-all duration-500 hover:shadow-2xl ${
                      i === 3 
                      ? 'bg-agri-deep text-white border-transparent' 
                      : 'bg-white border-slate-100 hover:border-agri-soft'
                    }`}>
                      <h3 className={`font-heading text-xl font-bold mb-4 flex items-center gap-3 ${i === 3 ? 'text-white' : 'text-agri-deep'}`}>
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center ${i === 3 ? 'bg-agri-yellow text-agri-deep' : 'bg-agri-soft text-agri-leaf'}`}>
                          {i === 0 && <FileText className="w-5 h-5" />}
                          {i === 1 && <FlaskConical className="w-5 h-5" />}
                          {i === 2 && <ClipboardList className="w-5 h-5" />}
                          {i === 3 && <AlertCircle className="w-5 h-5" />}
                        </span>
                        {b.title}
                      </h3>
                      <div className={`text-sm leading-relaxed whitespace-pre-line ${i === 3 ? 'text-white/80' : 'text-muted-foreground'}`}>
                        {b.body}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          );
        })()}

      </section>
    </>
  );
}
