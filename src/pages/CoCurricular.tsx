import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-academics.jpg";
import { Music, Trophy, Users, Mic, Palette, Globe, ShieldCheck, HeartHandshake, CheckCircle2, Target, Heart } from "lucide-react";

const activities = [
  { icon: Trophy, title: "Sports & Athletics", text: "Inter-college tournaments in cricket, volleyball, kabaddi and athletics." },
  { icon: Music, title: "Cultural Club", text: "Music, dance and drama performances during campus festivals." },
  { icon: Users, title: "NSS & NCC", text: "Community service, leadership training and national integration." },
  { icon: Mic, title: "Literary Club", text: "Debates, quizzes, essay writing and public speaking events." },
  { icon: Palette, title: "Arts & Crafts", text: "Photography, painting and creative expression workshops." },
  { icon: Globe, title: "Eco Club", text: "Environment awareness drives, tree planting and sustainability projects." },
];

const CoCurricular = () => (
  <>
    <PageHero
      eyebrow="Academics"
      title="Co-curricular Activities"
      subtitle="Beyond the classroom — clubs, sports and cultural pursuits that shape well-rounded agricultural professionals."
      image={heroImg}
      quickLinks={activities.map((a) => ({ label: a.title, href: `#${a.title.toLowerCase().replace(/\W/g, "-")}` }))}
    />
    <section className="container mx-auto px-6 lg:px-10 py-24 space-y-28">
      
      {/* EXISTING OVERVIEW GRID */}
      <div>
        <SectionReveal>
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">Overview</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep mb-4">Clubs & Activities</h2>
            <p className="text-muted-foreground">A vibrant campus life complementing our academic excellence.</p>
          </div>
        </SectionReveal>

        <SectionReveal stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <div id={title.toLowerCase().replace(/\W/g, "-")} className="card-premium p-7 h-full scroll-mt-28">
                <Icon className="w-8 h-8 text-agri-leaf mb-4" />
                <h3 className="font-heading font-bold text-xl text-agri-deep mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </SectionReveal>
      </div>

      {/* NEW NCC SECTION */}
      <SectionReveal>
        <div className="grid lg:grid-cols-12 gap-12 items-center bg-agri-soft/20 rounded-[2.5rem] p-8 lg:p-12 border border-agri-soft">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-full overflow-hidden bg-white border border-border shadow-xl flex items-center justify-center">
               <ShieldCheck className="w-48 h-48 text-agri-green opacity-20 absolute" />
               <div className="text-center relative z-10 p-8">
                 <ShieldCheck className="w-16 h-16 text-agri-green mx-auto mb-4" />
                 <h3 className="font-heading font-black text-3xl text-agri-deep mb-2">NCC</h3>
                 <p className="font-bold text-agri-leaf tracking-wider uppercase text-sm">National Cadet Corps</p>
               </div>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf">Discipline & Patriotism</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep">National Cadet Corps</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
              <p>The National Cadet Corps is the youth wing of Armed Forces with its Headquarters at New Delhi, Delhi, India. It is open to school and college students on voluntary basis. National Cadet Corps is a Tri-Services Organization, comprising the Army, Navy and Air Wing, engaged in grooming the youth of the country into disciplined and patriotic citizens.</p>
              <p>The National Cadet Corps in India is a voluntary organization which recruits cadets from high schools, higher secondary, colleges and universities all over India. The Cadets are given basic military training in small arms and parades. The officers and cadets have no liability for active military service once they complete their course.</p>
              <div className="p-5 bg-white border border-border/60 rounded-2xl shadow-sm mt-6">
                <p className="font-bold text-agri-deep flex items-center gap-2">
                  <Target className="w-5 h-5 text-agri-leaf" /> JKKMCAS NCC Unit
                </p>
                <p className="mt-2 text-sm">The NCC Unit of JKKMCAS, TN Palayam, consists of 15 cadets. The cadets are trained as per the scheduled programmes.</p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* NEW NSS SECTION */}
      <SectionReveal>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf">Service & Harmony</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-agri-deep">National Service Scheme (NSS)</h2>
            <p className="text-muted-foreground leading-relaxed text-justify">
              JKKMCAS NSS Cell aims at developing a sense of social and civic responsibility and utilizing their knowledge in finding practical solutions to individual and community problems. It induces everyone to selfless services.
            </p>

            <div className="space-y-6 mt-8">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-agri-soft/10 border border-border/50">
                <div className="w-12 h-12 rounded-full bg-agri-soft shrink-0 flex items-center justify-center">
                  <Target className="w-6 h-6 text-agri-green" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-agri-deep mb-2">Objectives</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed text-justify">
                    To understand the community in which they work. Develop competence required for group-living and sharing of responsibilities to acquire leadership qualities and democratic attitudes. To develop capacity to meet emergencies and natural disasters and practice national integration and social harmony.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-agri-yellow/10 border border-border/50">
                <div className="w-12 h-12 rounded-full bg-agri-yellow/20 shrink-0 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-agri-yellow" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-agri-deep mb-2">Motto</h4>
                  <p className="text-sm text-agri-deep/80 leading-relaxed italic font-medium">
                    The Motto of NSS <span className="text-agri-green font-bold">"Not Me but You"</span> reflects the essence of democratic living and upholds the need for self-less service.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="card-premium p-8 h-full bg-gradient-to-b from-white to-agri-soft/10">
              <div className="flex items-center gap-3 mb-6">
                <HeartHandshake className="w-8 h-8 text-agri-leaf" />
                <h3 className="font-heading font-bold text-2xl text-agri-deep">NSS Events</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-6">The NSS unit in JKKMCAS is regularly organizing the following events:</p>
              <ul className="space-y-4">
                {[
                  "NSS camps are being arranged in the nearby villages for a week by the NSS volunteers of JKKMCAS.",
                  "Campus cleaning",
                  "Blood donation camp",
                  "One student - one tree programme",
                  "Parthenium eradication Awareness Programme/ Rally",
                  "Vigilance awareness programs"
                ].map((event, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-agri-leaf shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground font-medium">{event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionReveal>

    </section>
  </>
);

export default CoCurricular;
