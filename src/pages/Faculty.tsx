import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-faculty.jpg";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { getFullUrl, API_BASE_URL } from "@/config";
import { getImage } from "@/utils/facultyUtils";

const Faculty = () => {
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [pubs, setPubs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch Faculty
    fetch(`${API_BASE_URL}/api.php`)
      .then(res => res.json())
      .then(data => {
        const grouped: any = {};
        data.forEach((m: any) => {
          if (!grouped[m.department]) grouped[m.department] = { department: m.department, members: [] };
          grouped[m.department].members.push(m);
        });
        setFacultyList(Object.values(grouped));
      });

    // Fetch Publications
    fetch(`${API_BASE_URL}/publications_api.php`)
      .then(res => res.json())
      .then(data => {
        setPubs(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Faculty...</div>;

  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Mentors who shape minds and fields."
        subtitle="Our distinguished faculty bring decades of research, industry expertise and a passion for cultivating agricultural innovation."
        image={heroImg}
        quickLinks={facultyList.map((d) => ({
          label: d.department,
          href: `#${d.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        }))}
      />

      <section id="profiles" className="container mx-auto px-6 lg:px-10 py-24 space-y-32">
        {facultyList.map((dept, deptIndex) => (
          <div key={deptIndex} id={dept.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-32">
            <SectionReveal>
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px bg-border flex-1" />
                <h2 className="font-heading text-xl sm:text-3xl font-bold text-agri-deep text-center">{dept.department}</h2>
                <div className="h-px bg-border flex-1" />
              </div>
            </SectionReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
              {dept.members.map((member: any, idx: number) => (
                <div key={idx} className="group relative">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border bg-white">
                    <img src={getFullUrl(getImage(member.name, member.photo_url))} className="w-full h-full object-cover object-top" />
                  </div>
                  <Link 
                    to={`/faculty/${member.slug}`}
                    className="block bg-agri-deep p-5 rounded-2xl -mt-12 mx-4 relative z-10 shadow-xl group-hover:-translate-y-2 transition-all"
                  >
                    <h3 className="text-white font-bold text-sm mb-1 leading-tight">{member.name}</h3>
                    <p className="text-xs text-white/60">{member.designation}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* PUBLICATIONS SECTION */}
      <section id="publications" className="container mx-auto px-6 lg:px-10 pb-24 scroll-mt-28 space-y-16">
        <SectionReveal>
          <h2 className="font-heading text-4xl font-bold text-agri-deep mb-4">Books & Publications</h2>
          <p className="text-muted-foreground max-w-2xl">
            Authored works and research publications by our esteemed faculty members.
          </p>
        </SectionReveal>

        <SectionReveal stagger className="grid md:grid-cols-2 gap-6">
          {pubs.map((pub: any) => {
            const cardContent = (
              <>
                <div className="w-24 sm:w-32 aspect-[3/4] bg-emerald-50 rounded-lg flex items-center justify-center shrink-0 border border-emerald-100 group-hover:scale-105 transition-transform overflow-hidden relative">
                   {pub.image_url ? (
                     <img src={getFullUrl(pub.image_url)} alt={pub.title} className="w-full h-full object-cover" />
                   ) : (
                     <BookOpen className="w-10 h-10 text-emerald-600 opacity-40" />
                   )}
                </div>
                <div className="flex flex-col justify-center flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1 sm:mb-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-600">{pub.type}</span>
                  </div>
                  <h3 className="font-heading font-bold text-emerald-950 mb-2 line-clamp-2 leading-tight group-hover:text-emerald-700 transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">{pub.details}</p>
                  <p className="text-xs font-semibold text-emerald-900 mt-auto">Author: {pub.author}</p>
                </div>
              </>
            );

            const commonClasses = "flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group";

            if (pub.link) {
              return (
                <a
                  key={pub.id}
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${commonClasses} cursor-pointer hover:border-emerald-600 hover:-translate-y-1`}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <div key={pub.id} className={commonClasses}>
                {cardContent}
              </div>
            );
          })}
        </SectionReveal>
      </section>
    </>
  );
};

export default Faculty;
