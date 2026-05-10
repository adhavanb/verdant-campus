import { useState, useEffect } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { API_BASE_URL } from "@/config";
import { BookOpen, Library, Video, Download, ExternalLink, Loader2 } from "lucide-react";

const staticResources = [
  { icon: Library, title: "ICAR e-Courses", text: "Official undergraduate course material across agricultural disciplines.", href: "https://ecourses.icar.gov.in" },
  { icon: BookOpen, title: "TNAU Agritech Portal", text: "Crop-wise cultivation practices, expert systems and advisories.", href: "https://agritech.tnau.ac.in" },
  { icon: Video, title: "NPTEL Lectures", text: "Free video courses from IITs and IISc on agriculture and allied sciences.", href: "https://nptel.ac.in" },
  { icon: Download, title: "e-Krishi Shiksha", text: "Digital learning resources and reference books from ICAR.", href: "https://ekrishishiksha.net" },
];

const iconMap: Record<string, any> = {
  "ICAR e-Courses": Library,
  "TNAU Agritech Portal": BookOpen,
  "NPTEL Lectures": Video,
  "e-Krishi Shiksha": Download,
};

const StudyLink = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/student_api.php?page=study-link`)
      .then(res => res.json())
      .then(result => {
        if (result.status && result.data) {
          setData(result.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const parseBlocks = (content: any) => {
    try {
      const parsed = JSON.parse(content);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-agri-soft border-t-agri-leaf rounded-full animate-spin mb-4" />
      <p className="text-agri-deep font-bold tracking-widest uppercase text-[10px]">Loading Study Resources...</p>
    </div>
  );

  const blocks = data ? parseBlocks(data.content) : staticResources.map(r => ({ title: r.title, body: r.text }));

  return (
    <>
      <PageHero
        eyebrow="Students Corner"
        title={data?.title || "Study Link"}
        subtitle="Curated digital libraries, e-courses and learning portals — everything a modern agriculture student needs."
        image={heroImg}
        quickLinks={blocks.map((r: any) => ({ label: r.title, href: `#${r.title.toLowerCase().replace(/\W/g, "-")}` }))}
      />
      <section className="container mx-auto px-6 lg:px-10 py-24">
        <SectionReveal stagger className="grid sm:grid-cols-2 gap-6">
          {blocks.map(({ title, body }: any) => {
            const Icon = iconMap[title] || Library;
            return (
              <a
                key={title}
                id={title.toLowerCase().replace(/\W/g, "-")}
                href="#" // You can edit URLs in the future or keep as placeholders
                target="_blank"
                rel="noopener noreferrer"
                className="card-premium p-7 scroll-mt-28 group block"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-agri-soft flex items-center justify-center text-agri-leaf group-hover:bg-agri-leaf group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-agri-leaf transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
              </a>
            );
          })}
        </SectionReveal>
      </section>
    </>
  );
};

export default StudyLink;
