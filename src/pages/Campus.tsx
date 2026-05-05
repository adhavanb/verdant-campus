import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-campus.jpg";
import { supabase } from "@/integrations/supabase/client";

type Photo = { id: string; image_url: string; title: string | null; category: string | null };

const facilities = [
  "Farm",
  "Lab Facility",
  "Hostel",
  "Library",
  "Exam Cell",
  "Internet Facility",
  "Play Ground",
  "Transport",
];

const Campus = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  useEffect(() => {
    supabase.from("campus_gallery").select("*").order("sort_order").then(({ data }) => {
      setPhotos((data as Photo[]) ?? []);
    });
  }, []);
  return (
  <>
    <PageHero
      eyebrow="Campus Life"
      title="A 113-acre canvas for curiosity."
      subtitle="From experimental farms to vibrant student activities — campus life at JKKMCAS is built for discovery, growth and belonging."
      image={heroImg}
      quickLinks={[
        { label: "Facilities", href: "#facilities" },
        { label: "Activities", href: "#activities" },
        { label: "Media", href: "#media" },
        { label: "Videos", href: "#videos" },
      ]}
    />

    {/* ================= FACILITIES ================= */}
    <section
      id="facilities"
      className="container mx-auto px-6 lg:px-10 py-24 scroll-mt-28"
    >
      <SectionReveal>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-12">
          Facilities
        </h2>
      </SectionReveal>

      <SectionReveal
        stagger
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {facilities.map((f) => (
          <div
            key={f}
            className="group aspect-square rounded-3xl bg-gradient-to-br from-agri-soft to-card border border-border flex items-center justify-center text-center p-5 transition-all duration-500 hover:-translate-y-2 hover:border-agri-leaf hover:shadow-[0_20px_60px_hsl(var(--agri-leaf)/0.25)]"
          >
            <span className="font-heading font-bold text-lg text-agri-deep group-hover:text-agri-primary transition-colors">
              {f}
            </span>
          </div>
        ))}
      </SectionReveal>
    </section>

    {/* ================= ACTIVITIES ================= */}
    <section
      id="activities"
      className="container mx-auto px-6 lg:px-10 py-24 scroll-mt-28"
    >
      <SectionReveal>
        <h2 className="font-heading text-4xl font-bold text-agri-deep mb-6">
          Activities
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          Students actively participate in workshops, field visits, cultural
          events, and agricultural innovation programs that enrich both academic
          and personal growth.
        </p>
      </SectionReveal>
    </section>

    {/* ================= GALLERY ================= */}
    {photos.length > 0 && (
      <section id="gallery" className="container mx-auto px-6 lg:px-10 py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-4xl font-bold text-agri-deep mb-12">Gallery</h2>
        </SectionReveal>
        <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((p) => (
            <div key={p.id} className="aspect-square rounded-2xl overflow-hidden border border-border group">
              <img src={p.image_url} alt={p.title ?? "Campus"} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </SectionReveal>
      </section>
    )}

    {/* ================= MEDIA ================= */}
    <section
      id="media"
      className="container mx-auto px-6 lg:px-10 py-24 scroll-mt-28"
    >
      <SectionReveal>
        <h2 className="font-heading text-4xl font-bold text-agri-deep mb-6">
          JKKMCAS in Media
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          Explore how our institution is featured across media platforms for
          achievements, research contributions, and student success stories.
        </p>
      </SectionReveal>
    </section>

    {/* ================= VIDEOS ================= */}
    <section
      id="videos"
      className="container mx-auto px-6 lg:px-10 py-24 scroll-mt-28"
    >
      <SectionReveal>
        <h2 className="font-heading text-4xl font-bold text-agri-deep mb-6">
          Videos
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          Watch campus life, academic activities, and success journeys through
          our curated video gallery.
        </p>
      </SectionReveal>
    </section>
  </>
  );
};

export default Campus;