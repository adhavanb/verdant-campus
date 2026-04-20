import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { BookOpen, Library, Video, Download, ExternalLink } from "lucide-react";

const resources = [
  { icon: Library, title: "ICAR e-Courses", text: "Official undergraduate course material across agricultural disciplines.", href: "https://ecourses.icar.gov.in" },
  { icon: BookOpen, title: "TNAU Agritech Portal", text: "Crop-wise cultivation practices, expert systems and advisories.", href: "https://agritech.tnau.ac.in" },
  { icon: Video, title: "NPTEL Lectures", text: "Free video courses from IITs and IISc on agriculture and allied sciences.", href: "https://nptel.ac.in" },
  { icon: Download, title: "e-Krishi Shiksha", text: "Digital learning resources and reference books from ICAR.", href: "https://ekrishishiksha.net" },
];

const StudyLink = () => (
  <>
    <PageHero
      eyebrow="Students Corner"
      title="Study Link"
      subtitle="Curated digital libraries, e-courses and learning portals — everything a modern agriculture student needs."
      image={heroImg}
      quickLinks={resources.map((r) => ({ label: r.title, href: `#${r.title.toLowerCase().replace(/\W/g, "-")}` }))}
    />
    <section className="container mx-auto px-6 lg:px-10 py-24">
      <SectionReveal stagger className="grid sm:grid-cols-2 gap-6">
        {resources.map(({ icon: Icon, title, text, href }) => (
          <a
            key={title}
            id={title.toLowerCase().replace(/\W/g, "-")}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="card-premium p-7 scroll-mt-28 group block"
          >
            <div className="flex items-start justify-between mb-4">
              <Icon className="w-8 h-8 text-agri-leaf" />
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-agri-leaf transition-colors" />
            </div>
            <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
          </a>
        ))}
      </SectionReveal>
    </section>
  </>
);

export default StudyLink;
