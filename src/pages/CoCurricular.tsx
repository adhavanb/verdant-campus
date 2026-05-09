import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Music, Trophy, Users, Mic, Palette, Globe, ShieldCheck, HeartHandshake, CheckCircle2, Target, Heart } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";

const CoCurricular = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/cocurricular_api.php`)
      .then(res => res.json())
      .then(res => {
        if (res.status) setItems(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const nccItem = items.find(i => i.category === 'NCC');
  const nssItem = items.find(i => i.category === 'NSS');
  const clubs = items.filter(i => i.category !== 'NCC' && i.category !== 'NSS');

  // Helper to get icon for category/title
  const getIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('sport')) return Trophy;
    if (t.includes('cultural')) return Music;
    if (t.includes('literary')) return Mic;
    if (t.includes('art')) return Palette;
    if (t.includes('eco')) return Globe;
    return Users;
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-agri-deep">Loading Activities...</div>;

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Co-curricular Activities"
        subtitle="Beyond the classroom — clubs, sports and cultural pursuits that shape well-rounded agricultural professionals."
        image={heroImg}
        quickLinks={items.map((a) => ({ label: a.title, href: `#${a.title.toLowerCase().replace(/\W/g, "-")}` }))}
      />
      <section className="container mx-auto px-6 lg:px-10 py-24 space-y-28">
        
        {/* CLUBS & ACTIVITIES GRID */}
        {clubs.length > 0 && (
          <div>
            <SectionReveal>
              <div className="mb-10 text-center max-w-3xl mx-auto">
                <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Overview</p>
                <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-4">Clubs & Activities</h2>
                <p className="text-muted-foreground">A vibrant campus life complementing our academic excellence.</p>
              </div>
            </SectionReveal>

            <SectionReveal stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {clubs.map((item) => {
                const Icon = getIcon(item.title);
                return (
                  <div key={item.id}>
                    <div id={item.title.toLowerCase().replace(/\W/g, "-")} className="card-premium p-7 h-full scroll-mt-28">
                      {item.image_url ? (
                        <img src={getFullUrl(item.image_url)} alt={item.title} className="w-full h-32 object-cover rounded-xl mb-4" />
                      ) : (
                        <Icon className="w-8 h-8 text-agri-leaf mb-4" />
                      )}
                      <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </SectionReveal>
          </div>
        )}

        {/* NCC SECTION */}
        {nccItem && (
          <SectionReveal>
            <div id={nccItem.title.toLowerCase().replace(/\W/g, "-")} className="grid lg:grid-cols-12 gap-12 items-center bg-agri-soft/20 rounded-[2.5rem] p-8 lg:p-12 border border-agri-soft scroll-mt-28">
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md aspect-square rounded-full overflow-hidden bg-white border border-border shadow-xl flex items-center justify-center">
                  {nccItem.image_url ? (
                    <img src={getFullUrl(nccItem.image_url)} alt="NCC" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <ShieldCheck className="w-48 h-48 text-agri-green opacity-20 absolute" />
                      <div className="text-center relative z-10 p-8">
                        <ShieldCheck className="w-16 h-16 text-agri-green mx-auto mb-4" />
                        <h3 className="font-heading font-black text-3xl text-agri-deep mb-2">NCC</h3>
                        <p className="font-bold text-agri-leaf tracking-wider uppercase text-sm">Discipline & Patriotism</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf">Discipline & Patriotism</p>
                <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep">{nccItem.title}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
                  {nccItem.description}
                </div>
              </div>
            </div>
          </SectionReveal>
        )}

        {/* NSS SECTION */}
        {nssItem && (
          <SectionReveal>
            <div id={nssItem.title.toLowerCase().replace(/\W/g, "-")} className="grid lg:grid-cols-12 gap-12 scroll-mt-28">
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf">Service & Harmony</p>
                <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep">{nssItem.title}</h2>
                <div className="text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
                  {nssItem.description}
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="card-premium p-8 h-full bg-gradient-to-b from-white to-agri-soft/10">
                  {nssItem.image_url ? (
                    <img src={getFullUrl(nssItem.image_url)} alt="NSS" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center py-10">
                      <HeartHandshake className="w-16 h-16 text-agri-leaf mb-4" />
                      <h3 className="font-heading font-bold text-2xl text-agri-deep">National Service Scheme</h3>
                      <p className="text-sm text-muted-foreground mt-4 italic">"Not Me but You"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SectionReveal>
        )}

      </section>
    </>
  );
};

export default CoCurricular;
