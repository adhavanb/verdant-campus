import { useState, useEffect } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-students.jpg";
import { API_BASE_URL } from "@/config";
import { Heart, UserCheck, MessageCircle, Calendar, Loader2 } from "lucide-react";

const staticFeatures = [
  { icon: UserCheck, title: "Faculty Mentor", text: "Each student is paired with a dedicated faculty advisor for academic and personal guidance." },
  { icon: MessageCircle, title: "Open Dialogue", text: "Confidential, judgement-free conversations on academic stress, career and wellbeing." },
  { icon: Calendar, title: "Regular Reviews", text: "Monthly one-on-one meetings to track progress and address concerns early." },
  { icon: Heart, title: "Parent Connect", text: "Quarterly parent-teacher interactions keep families informed and involved." },
];

const iconMap: Record<string, any> = {
  "Faculty Mentor": UserCheck,
  "Open Dialogue": MessageCircle,
  "Regular Reviews": Calendar,
  "Parent Connect": Heart,
};

const WardCounseling = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/student_api.php?page=ward-counseling`)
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
      <p className="text-agri-deep font-bold tracking-widest uppercase text-[10px]">Loading Counseling Info...</p>
    </div>
  );

  const blocks = data ? parseBlocks(data.content) : staticFeatures.map(f => ({ title: f.title, body: f.text }));

  return (
    <>
      <PageHero
        eyebrow="Students Corner"
        title={data?.title || "Ward Counseling"}
        subtitle="A personalised mentoring system pairing every student with a faculty advisor — for academics, career and life."
        image={heroImg}
        quickLinks={blocks.map((f: any) => ({ label: f.title, href: `#${f.title.toLowerCase().replace(/\W/g, "-")}` }))}
      />
      <section className="container mx-auto px-6 lg:px-10 py-24">
        <SectionReveal stagger className="grid sm:grid-cols-2 gap-6">
          {blocks.map(({ title, body }: any) => {
            const Icon = iconMap[title] || UserCheck;
            return (
              <div key={title} id={title.toLowerCase().replace(/\W/g, "-")} className="card-premium p-7 scroll-mt-28 group">
                <div className="w-12 h-12 rounded-2xl bg-agri-soft flex items-center justify-center text-agri-leaf mb-4 group-hover:bg-agri-leaf group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
              </div>
            );
          })}
        </SectionReveal>
      </section>
    </>
  );
};

export default WardCounseling;
