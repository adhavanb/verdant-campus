import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";

const programs = [
  { code: "B.Sc.", title: "B.Sc. (Hons.) Agriculture", note: "Accredited by ICAR, New Delhi" },
  { code: "B.Sc.", title: "B.Sc. (Hons.) Horticulture", note: "Affiliated to TNAU, Coimbatore" },
];

const departments = ["Crop Management", "Crop Improvement", "Crop Protection", "Horticulture", "Social Science"];

const Academics = () => (
  <>
    <PageHero
      eyebrow="Academics"
      title="A curriculum cultivated for tomorrow."
      subtitle="Four-year UG programmes designed around ICAR & TNAU standards, balancing rigorous coursework with experiential learning."
      image={heroImg}
      quickLinks={[
        { label: "Departments", href: "#departments" },
        { label: "Admission", href: "#admission" },
        { label: "Syllabus", href: "#syllabus" },
        { label: "Exam Cell", href: "#exam" },
      ]}
    />

    <section className="container mx-auto px-6 lg:px-10 py-24 space-y-20">
      <SectionReveal>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-3">Programmes</h2>
        <p className="text-muted-foreground max-w-2xl">Sixty-five percent (65%) of the sanctioned admission capacity is admitted through Tamil Nadu Agricultural University single-window counseling.</p>
      </SectionReveal>

      <SectionReveal stagger className="grid md:grid-cols-2 gap-8">
        {programs.map((p) => (
          <div key={p.title} className="card-premium p-10">
            <span className="text-xs font-bold tracking-widest text-agri-leaf">{p.code}</span>
            <h3 className="font-heading text-3xl font-bold mt-2 mb-3 text-agri-deep">{p.title}</h3>
            <p className="text-muted-foreground">{p.note}</p>
          </div>
        ))}
      </SectionReveal>

      <SectionReveal>
        <h2 id="departments" className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-8 scroll-mt-28">Departments</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {departments.map((d, i) => (
            <div
              key={d}
              className="group p-6 rounded-2xl border border-border bg-card hover:bg-agri-soft hover:border-agri-leaf transition-all duration-500"
            >
              <span className="text-agri-leaf font-bold text-sm">0{i + 1}</span>
              <p className="font-heading font-semibold text-agri-deep mt-2">{d}</p>
            </div>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal>
        <h2 id="admission" className="font-heading text-4xl font-bold text-agri-deep mb-4 scroll-mt-28">Admission</h2>
        <p className="text-muted-foreground max-w-2xl">Admissions follow TNAU single-window counseling. The remaining seats are filled through the management quota based on merit.</p>
      </SectionReveal>

      <SectionReveal>
        <h2 id="syllabus" className="font-heading text-4xl font-bold text-agri-deep mb-4 scroll-mt-28">Syllabus</h2>
        <p className="text-muted-foreground max-w-2xl">The B.Sc. (Hons.) curriculum follows ICAR's Fifth Dean's Committee recommendations, integrating coursework, RAWE and experiential learning.</p>
      </SectionReveal>

      <SectionReveal>
        <h2 id="exam" className="font-heading text-4xl font-bold text-agri-deep mb-4 scroll-mt-28">Exam Cell</h2>
        <p className="text-muted-foreground max-w-2xl">Examinations are conducted as per TNAU schedule. Hall tickets, results and revaluation requests are managed through the Exam Cell.</p>
      </SectionReveal>
    </section>
  </>
);

export default Academics;
