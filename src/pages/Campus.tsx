import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import BlockRenderer from "@/components/BlockRenderer";
import heroImg from "@/assets/page-campus.jpg";

type Photo = { id: string; image_url: string; title: string | null; category: string | null };

const DEFAULT_FACILITIES = [
  "Farm", "Lab Facility", "Hostel", "Library", "Exam Cell", "Internet Facility", "Play Ground", "Transport"
];

const Campus = () => {
  const photos: Photo[] = [];
  const page: any = null;

  const body = page?.body || {};
  const facilities = body.facilities || DEFAULT_FACILITIES;
  const activitiesText = body.activities_text || "Students actively participate in workshops, field visits, cultural events, and agricultural innovation programs that enrich both academic and personal growth.";
  const mediaText = body.media_text || "Explore how our institution is featured across media platforms for achievements, research contributions, and student success stories.";
  const videosText = body.videos_text || "Watch campus life, academic activities, and success journeys through our curated video gallery.";
  const blocks = body.blocks || [];

  return (
    <>
      <PageHero
        eyebrow={page?.hero_eyebrow || "Campus Life"}
        title={page?.title || "A 113-acre canvas for curiosity."}
        subtitle={page?.hero_subtitle || "From experimental farms to vibrant student activities — campus life at JKKMCAS is built for discovery, growth and belonging."}
        image={page?.hero_image_url || heroImg}
        quickLinks={[
          { label: "Facilities", href: "#facilities" },
          { label: "Activities", href: "#activities" },
          { label: "Gallery", href: "#gallery" },
          { label: "Media", href: "#media" },
          { label: "Videos", href: "#videos" },
        ]}
      />

      <section id="facilities" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-agri-deep mb-12">
            Facilities
          </h2>
        </SectionReveal>

        <SectionReveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {facilities.map((f: string) => (
            <div key={f} className="group aspect-square rounded-3xl bg-gradient-to-br from-agri-soft to-card border border-border flex items-center justify-center text-center p-5 transition-all duration-500 hover:-translate-y-2 hover:border-agri-leaf hover:shadow-[0_20px_60px_hsl(var(--agri-leaf)/0.25)]">
              <span className="font-heading font-bold text-lg text-agri-deep group-hover:text-agri-primary transition-colors">
                {f}
              </span>
            </div>
          ))}
        </SectionReveal>
      </section>

      <section id="activities" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-6">
            Activities
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
            {activitiesText}
          </p>
        </SectionReveal>
      </section>

      {photos.length > 0 && (
        <section id="gallery" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-12">Gallery</h2>
          </SectionReveal>
          <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((p) => (
              <div key={p.id} className="aspect-square rounded-2xl overflow-hidden border border-border group shadow-sm">
                <img src={p.image_url} alt={p.title ?? "Campus"} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </SectionReveal>
        </section>
      )}

      <section id="media" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-6">
            JKKMCAS in Media
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
            {mediaText}
          </p>
        </SectionReveal>
      </section>

      <section id="videos" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-6">
            Videos
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
            {videosText}
          </p>
        </SectionReveal>
      </section>

      {blocks.length > 0 && (
        <section className="container mx-auto px-6 lg:px-10 py-12 md:py-24">
          <BlockRenderer blocks={blocks} />
        </section>
      )}
    </>
  );
};

export default Campus;