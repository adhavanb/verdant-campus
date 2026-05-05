import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { CheckCircle2, FileText, ClipboardList, BookOpen, AlertCircle, FlaskConical, Target } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const DEFAULT_ACADEMICS_DATA = {
  programmes: [
    { code: "B.Sc.", title: "B.Sc. (Hons.) Agriculture", note: "Accredited by ICAR, New Delhi" },
    { code: "B.Sc.", title: "B.Sc. (Hons.) Horticulture", note: "Affiliated to TNAU, Coimbatore" }
  ],
  admission: {
    procedure: "Sanctioned admission capacity has been admitted through Tamil Nadu Agricultural University single window system counseling and the remaining directly by the Management of JKKMCAS - T.N. Palayam duly following the Tamil Nadu Agricultural university eligibility norms and merit. Non resident of India (NRI) Students shall also be eligible for admission as per the norms prescribed by Tamil Nadu Agricultural University.",
    applicationText1: "Application forms for admission to the management quota can be obtained from the office of Principal, J.K.K. Munirajah College Of Agricultural Science, T.N. Palayam.",
    applicationText2: "For details on admission under management quota, the Trust office Annai J.K.K Sampoorani Ammal Charitable Trust, Komarapalayam Namakkal District / JKKMCAS, T.N Palayam, Erode District may be contacted.",
    fees: "Fees prescribed by Tamil Nadu Agricultural University will be followed.",
    eligibility: [
      { group: "Group I:", subjects: "Mathematics, Physics, Chemistry, Biology" },
      { group: "Group II:", subjects: "Physics, Chemistry, Biology with a fourth (elective) subject viz., Biotechnology, Microbiology, Biochemistry and Home Science." },
      { group: "Group II(A):", subjects: "Physics, Botany and Zoology." }
    ],
    qualifyingMarks: [
      { cat: "OC", desc: "55% aggregate of all the four required subjects" },
      { cat: "BC & BCM", desc: "50% aggregate of all the four required subjects" },
      { cat: "MBC & DNC", desc: "45% aggregate of all the four required subjects" },
      { cat: "SC / SCA", desc: "A pass in qualifying examination" },
      { cat: "ST", desc: "A pass in qualifying examination" }
    ]
  },
  curriculum: {
    subtitle: "B.Sc. (Hons.) Agri 2017 - List of courses",
    semesters: [
      "I Year I Semester", "I Year II Semester", "II Year III Semester", "II Year IV Semester",
      "III Year V Semester", "III Year VI Semester", "IV Year VII Semester", "IV Year VIII Semester",
      "Optional courses & Syllabus"
    ]
  },
  assessment: {
    midSemester: [
      "Writing the mid-semester examination is a pre-requisite for writing the final theory and practical examinations.",
      "Mid semester is the internal component which will be conducted on 52nd day form the commencement of the semester.",
      "The mid semester examinations are to be conducted in the regular classes. Students failing to write mid-semester examination, will not be permitted to attend the classes further in the course concerned and the student will be awarded 'E' grade."
    ],
    practical: [
      "The practical examination is to be conducted on the last practical class.",
      "Submission of bona fide practical records certified by the Course Teacher is a pre-requisite for appearing in the practical examinations failing which 'F' grade will be awarded.",
      "Maximum marks allotted for practical is 40 (Write up - 25; Record - 5; Assignment – 5 and Viva Voce – 5).",
      "If a student fails to write practical examination, 'F' grade will be awarded. The student has to appear for the reappearance examination."
    ],
    theory: [
      "The final theory examinations are conducted outside the working days of the semester.",
      "The final theory examinations are conducted for 40 marks.",
      "The preparation of question papers and evaluation of answer sheets of final theory examination will be done by the Tamil Nadu Agricultural University."
    ],
    breaking: [
      "The minimum grade point to be secured for getting pass in a course is 6.00.",
      "In order to register for the III year courses (V semester), the students should successfully complete all the registered I year courses.",
      "In order to register for final year courses (VII semester), the students should successfully complete all the registered second year courses."
    ]
  }
};

export default function Academics() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data: result } = await supabase.from("settings").select("value").eq("key", "academics_page").maybeSingle();
      
      // Merge fetched data with defaults to avoid missing fields
      const fetchedValue = result?.value as object | null;
      const mergedData = {
        ...DEFAULT_ACADEMICS_DATA,
        ...(fetchedValue || {})
      };
      
      setData(mergedData);
      setLoading(false);
    };
    fetchSettings();
  }, []);

  if (loading || !data) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="A curriculum cultivated for tomorrow."
        subtitle="Four-year UG programmes designed around ICAR & TNAU standards, balancing rigorous coursework with experiential learning."
        image={heroImg}
        quickLinks={[
          { label: "Admission", href: "#admission" },
          { label: "Syllabus", href: "#syllabus" },
          { label: "Exam Cell", href: "#exam" },
        ]}
      />

      <section className="container mx-auto px-6 lg:px-10 py-24 space-y-28">
        {/* PROGRAMMES */}
        <div>
          <SectionReveal>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-3">Programmes</h2>
            <p className="text-muted-foreground max-w-2xl">Sixty-five percent (100%) of the sanctioned admission capacity is admitted through Tamil Nadu Agricultural University single-window counseling.</p>
          </SectionReveal>

          <SectionReveal stagger className="grid grid-cols-2 gap-4 md:gap-8 mt-10">
            {data?.programmes?.map((p: any) => (
              <div key={p.title}>
                <div className="card-premium p-10 h-full">
                  <span className="text-xs font-bold tracking-widest text-agri-leaf">{p.code}</span>
                  <h3 className="font-heading text-3xl font-bold mt-2 mb-3 text-agri-deep">{p.title}</h3>
                  <p className="text-muted-foreground">{p.note}</p>
                </div>
              </div>
            ))}
          </SectionReveal>
        </div>


        {/* ADMISSION */}
        <SectionReveal>
          <div className="mb-12">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Join Us</p>
            <h2 id="admission" className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep scroll-mt-28">Admission</h2>
          </div>

          <div className="grid grid-cols-12 gap-4 lg:gap-10">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h3 className="text-2xl font-heading font-bold text-agri-deep flex items-center gap-2">
                  <FileText className="w-6 h-6 text-agri-green" /> Admission Procedure
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
                  {data.admission.procedure}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-heading font-bold text-agri-deep flex items-center gap-2">
                  <ClipboardList className="w-6 h-6 text-agri-green" /> Application & Fees
                </h3>
                <div className="p-6 rounded-2xl bg-white border border-border shadow-sm">
                  {data.admission.applicationText1 && (
                    <p className="text-muted-foreground leading-relaxed text-justify mb-4">
                      {data.admission.applicationText1}
                    </p>
                  )}
                  {data.admission.applicationText2 && (
                    <p className="text-muted-foreground leading-relaxed text-justify mb-4">
                      {data.admission.applicationText2}
                    </p>
                  )}
                  {data.admission.fees && (
                    <div className="mt-6 pt-6 border-t border-border/60">
                      <span className="font-bold text-agri-deep">Fees:</span>
                      <span className="text-muted-foreground ml-2">{data.admission.fees}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-agri-soft/20 border border-agri-soft rounded-3xl p-8 shadow-sm">
                <h3 className="text-xl font-heading font-bold text-agri-deep mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-agri-leaf" /> Eligibility (Academic Stream)
                </h3>
                <ul className="space-y-4 mb-10">
                  {data?.admission?.eligibility?.map((e: any, idx: number) => (
                    <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="font-bold text-agri-leaf min-w-[70px]">{e.group}</span>
                      <span>{e.subjects}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-xl font-heading font-bold text-agri-deep mb-4">Minimum Qualifying Marks</h3>
                <p className="text-xs text-muted-foreground mb-4">For Academic Stream / Vocational Stream</p>
                <div className="space-y-3">
                  {data?.admission?.qualifyingMarks?.map((m: any, idx: number) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-border/40 last:border-0 gap-1">
                      <span className="font-bold text-agri-deep text-sm whitespace-nowrap">{m.cat}</span>
                      <span className="text-xs text-muted-foreground sm:text-right">{m.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* SYLLABUS */}
        <SectionReveal>
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Curriculum</p>
            <h2 id="syllabus" className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep scroll-mt-28 mb-4">Syllabus</h2>
            <p className="text-muted-foreground">{data.curriculum.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {data?.curriculum?.semesters?.map((sem: string) => (
              <div key={sem} className="flex items-center gap-3 p-5 rounded-2xl border border-border bg-white hover:border-agri-leaf hover:shadow-md transition-all duration-300 group cursor-default">
                <div className="w-10 h-10 rounded-full bg-agri-soft/50 group-hover:bg-agri-soft flex items-center justify-center shrink-0 transition-colors">
                  <BookOpen className="w-4 h-4 text-agri-leaf" />
                </div>
                <span className="font-heading font-semibold text-agri-deep text-sm leading-tight group-hover:text-agri-green transition-colors">{sem}</span>
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* EXAM CELL */}
        <SectionReveal>
          <div className="mb-12">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Assessment</p>
            <h2 id="exam" className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep scroll-mt-28 mb-4">Exam Cell</h2>
            <p className="text-muted-foreground max-w-2xl">Semester examinations are conducted in three splits as per TNAU rules to continuously assess and evaluate student progress.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-md transition-all">
              <h3 className="font-heading text-xl font-bold text-agri-deep mb-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-agri-soft flex items-center justify-center">
                  <FileText className="w-5 h-5 text-agri-green" />
                </span>
                Mid Semester Examination
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-5">
                {data?.assessment?.midSemester?.map((rule: string, idx: number) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-md transition-all">
              <h3 className="font-heading text-xl font-bold text-agri-deep mb-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-agri-soft flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-agri-green" />
                </span>
                Practical Examination
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-5">
                {data?.assessment?.practical?.map((rule: string, idx: number) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-md transition-all">
              <h3 className="font-heading text-xl font-bold text-agri-deep mb-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-agri-soft flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-agri-green" />
                </span>
                Final Theory Examination
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-5">
                {data?.assessment?.theory?.map((rule: string, idx: number) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-agri-deep shadow-lg text-white relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <Target className="w-48 h-48" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-4 flex items-center gap-3 relative z-10 text-white">
                <span className="w-10 h-10 rounded-full bg-agri-yellow text-agri-deep flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </span>
                Breaking System
              </h3>
              <ul className="space-y-3 text-sm text-white/90 list-disc pl-5 relative z-10">
                {data?.assessment?.breaking?.map((rule: string, idx: number) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
