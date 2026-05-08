import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-campus.jpg";
import { API_BASE_URL, getFullUrl } from "@/config";
import { X, ChevronLeft, ChevronRight, ArrowLeft, FolderOpen } from "lucide-react";

const Campus = () => {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{photos:any[], index:number}|null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/campus_gallery_api.php`)
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const facilities = data.facilities || [];
  const activities = data.activities || [];
  const media      = data.media      || [];
  const videos     = data.videos     || [];

  const getYouTubeEmbed = (url: string) => {
    const match = url?.match(/(?:youtu\.be\/|v=|\/embed\/)([a-zA-Z0-9_-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };

  const openLightbox = (photos: any[], index: number) => setLightbox({ photos, index });

  return (
    <>
      <PageHero
        slug="campus"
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

      <FolderGallerySection id="facilities" title="Facilities" folders={facilities} openLightbox={openLightbox}
        emptyText="Farm, Lab Facility, Hostel, Library, Exam Cell, Internet Facility, Play Ground, Transport" />

      <FolderGallerySection id="activities" title="Activities" folders={activities} openLightbox={openLightbox}
        emptyText="Students actively participate in workshops, field visits, cultural events, and agricultural innovation programs." />

      <FolderGallerySection id="media" title="JKKMCAS in Media" folders={media} openLightbox={openLightbox}
        emptyText="Explore how our institution is featured across media platforms for achievements and student success stories." />

      {/* Videos */}
      <VideoSection videos={videos} getYouTubeEmbed={getYouTubeEmbed} />

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white/70 hover:text-white z-10" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          {lightbox.index > 0 && (
            <button className="absolute left-4 text-white/70 hover:text-white z-10" onClick={e => { e.stopPropagation(); setLightbox({...lightbox, index: lightbox.index-1}); }}>
              <ChevronLeft className="w-10 h-10" />
            </button>
          )}
          {lightbox.index < lightbox.photos.length-1 && (
            <button className="absolute right-4 text-white/70 hover:text-white z-10" onClick={e => { e.stopPropagation(); setLightbox({...lightbox, index: lightbox.index+1}); }}>
              <ChevronRight className="w-10 h-10" />
            </button>
          )}
          <div className="max-w-5xl max-h-[90vh] p-4" onClick={e => e.stopPropagation()}>
            <img src={getFullUrl(lightbox.photos[lightbox.index].image_url)} alt="" className="max-w-full max-h-[85vh] object-contain rounded-lg" />
            {lightbox.photos[lightbox.index].title && (
              <p className="text-white text-center mt-3 font-medium">{lightbox.photos[lightbox.index].title}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

// ── Clickable Folder Gallery ──
function FolderGallerySection({ id, title, folders, openLightbox, emptyText }: any) {
  const [activeFolder, setActiveFolder] = useState<any>(null);

  if (folders.length === 0) {
    return (
      <section id={id} className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-6">{title}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">{emptyText}</p>
        </SectionReveal>
      </section>
    );
  }

  // ── Inside a folder: show photos ──
  if (activeFolder) {
    const photos = activeFolder.photos || [];
    return (
      <section id={id} className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <button onClick={() => setActiveFolder(null)}
              className="p-2 rounded-xl bg-agri-soft hover:bg-agri-leaf/20 transition-colors">
              <ArrowLeft className="w-5 h-5 text-agri-green" />
            </button>
            <div>
              <p className="text-xs font-bold text-agri-primary/60 uppercase tracking-wider">{title}</p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-agri-deep">{activeFolder.title}</h2>
            </div>
          </div>
        </SectionReveal>

        {photos.length === 0 ? (
          <p className="text-muted-foreground">Photos coming soon.</p>
        ) : (
          <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((p: any, idx: number) => (
              <div key={p.id}
                className="aspect-square rounded-2xl overflow-hidden border border-border group shadow-sm cursor-pointer hover:shadow-lg transition-all"
                onClick={() => openLightbox(photos, idx)}>
                <img src={getFullUrl(p.image_url)} alt={p.title || "Photo"} loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </SectionReveal>
        )}
      </section>
    );
  }

  // ── Folder cards view ──
  return (
    <section id={id} className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-8">{title}</h2>
      </SectionReveal>
      <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {folders.map((folder: any) => {
          const cover = folder.cover_url
            ? getFullUrl(folder.cover_url)
            : folder.photos?.[0]?.image_url
            ? getFullUrl(folder.photos[0].image_url)
            : null;
          const count = folder.photos?.length || 0;

          return (
            <div key={folder.id}
              onClick={() => setActiveFolder(folder)}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              {cover ? (
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={cover} alt={folder.title} loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-gradient-to-br from-agri-soft to-slate-100 flex items-center justify-center">
                  <FolderOpen className="w-14 h-14 text-agri-primary/30" />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-heading font-bold text-agri-deep group-hover:text-agri-primary transition-colors text-sm md:text-base">{folder.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{count} photo{count !== 1 ? 's' : ''}</p>
              </div>
            </div>
          );
        })}
      </SectionReveal>
    </section>
  );
}

// ── Videos Section ──
function VideoSection({ videos, getYouTubeEmbed }: any) {
  const [activeFolder, setActiveFolder] = useState<any>(null);

  if (videos.length === 0) {
    return (
      <section id="videos" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-6">Videos</h2>
          <p className="text-muted-foreground text-lg">Watch campus life, academic activities, and success journeys through our curated video gallery.</p>
        </SectionReveal>
      </section>
    );
  }

  if (activeFolder) {
    return (
      <section id="videos" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <button onClick={() => setActiveFolder(null)} className="p-2 rounded-xl bg-agri-soft hover:bg-agri-leaf/20 transition-colors">
              <ArrowLeft className="w-5 h-5 text-agri-green" />
            </button>
            <div>
              <p className="text-xs font-bold text-agri-primary/60 uppercase tracking-wider">Videos</p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-agri-deep">{activeFolder.title}</h2>
            </div>
          </div>
        </SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(activeFolder.photos || []).map((v: any) => {
            const embedUrl = getYouTubeEmbed(v.video_url || '');
            return embedUrl ? (
              <div key={v.id} className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <div className="aspect-video"><iframe src={embedUrl} title={v.title||"Video"} className="w-full h-full" allowFullScreen /></div>
                {v.title && <div className="p-3 bg-white"><p className="text-sm font-bold text-agri-deep">{v.title}</p></div>}
              </div>
            ) : (
              <a key={v.id} href={v.video_url} target="_blank" rel="noreferrer" className="block rounded-2xl border border-border p-6 bg-white hover:shadow-md transition">
                <p className="font-bold text-agri-deep">{v.title||"Watch Video"}</p>
              </a>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section id="videos" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 scroll-mt-28">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-agri-deep mb-8">Videos</h2>
      </SectionReveal>
      <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {videos.map((folder: any) => (
          <div key={folder.id} onClick={() => setActiveFolder(folder)}
            className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="aspect-[4/3] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-l-[18px] border-l-white border-y-[12px] border-y-transparent ml-1" />
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-heading font-bold text-agri-deep group-hover:text-agri-primary transition-colors text-sm md:text-base">{folder.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{folder.photos?.length || 0} video(s)</p>
            </div>
          </div>
        ))}
      </SectionReveal>
    </section>
  );
}

export default Campus;