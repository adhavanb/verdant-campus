import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-faculty.jpg";

const faculty = [
  { name: "Dr. R. Subramanian", role: "Dean & Professor", dept: "Crop Management" },
  { name: "Dr. M. Lakshmi", role: "Associate Professor", dept: "Horticulture" },
  { name: "Dr. K. Arunachalam", role: "Assistant Professor", dept: "Crop Protection" },
  { name: "Dr. P. Vasanthi", role: "Assistant Professor", dept: "Crop Improvement" },
  { name: "Dr. S. Kumaran", role: "Assistant Professor", dept: "Social Science" },
  { name: "Dr. N. Devi", role: "Assistant Professor", dept: "Crop Management" },
];

const Faculty = () => (
  <>
    <PageHero
      eyebrow="Faculty"
      title="Mentors who shape minds and fields."
      subtitle="Our distinguished faculty bring decades of research, industry expertise and a passion for cultivating agricultural innovation."
      image={heroImg}
      quickLinks={[
        { label: "Profiles", href: "#profiles" },
        { label: "Publications", href: "#publications" },
      ]}
    />

    <section id="profiles" className="container mx-auto px-6 lg:px-10 py-24 scroll-mt-28">
      <h2 className="font-heading text-4xl font-bold text-agri-deep mb-10">Profiles</h2>
      <SectionReveal stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {faculty.map((f) => (
          <div
            key={f.name}
            className="card-premium p-7 flex items-center gap-5"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-agri-leaf to-agri-primary text-white flex items-center justify-center font-heading font-bold text-xl flex-shrink-0">
              {f.name.split(" ").slice(-1)[0][0]}
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-agri-deep">{f.name}</h3>
              <p className="text-sm text-muted-foreground">{f.role}</p>
              <p className="text-xs text-agri-leaf font-semibold mt-1">{f.dept}</p>
            </div>
          </div>
        ))}
      </SectionReveal>
    </section>

    <section id="publications" className="container mx-auto px-6 lg:px-10 pb-24 scroll-mt-28">
      <SectionReveal>
        <h2 className="font-heading text-4xl font-bold text-agri-deep mb-6">Publications</h2>
        <p className="text-muted-foreground max-w-2xl">
          Research papers, journal articles and conference proceedings authored by our faculty across crop science, horticulture and agricultural sustainability.
        </p>
      </SectionReveal>
    </section>
  </>
);

export default Faculty;
