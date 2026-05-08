import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-faculty.jpg";
import { Mail, Linkedin, BookOpen, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { facultyData } from "@/data/facultyData";
import { publicationsData } from "@/data/publicationsData";

export const getImage = (name: string, photo_url?: string | null) => {
  if (photo_url) return photo_url;
  const seedName = encodeURIComponent(name.replace(/Dr\.|Mr\.|Mrs\./gi, "").trim());
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seedName}&backgroundColor=e5e7eb&textColor=000000`;
};

const Faculty = () => {
  const [facultyList] = useState<any[]>(facultyData);
  const [loading] = useState(false);

  if (loading) {
    return <div className="min-h-[70vh] flex items-center justify-center">Loading Faculty Profiles...</div>;
  }

  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Mentors who shape minds and fields."
        subtitle="Our distinguished faculty bring decades of research, industry expertise and a passion for cultivating agricultural innovation."
        image={heroImg}
        quickLinks={facultyList.map((d) => ({
          label: d.department.replace("Department of ", "").split(" ").slice(0, 2).join(" "),
          href: `#${d.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        }))}
      />

      <section id="profiles" className="container mx-auto px-6 lg:px-10 py-24 space-y-32">
        {facultyList.map((dept, deptIndex) => (
          <div key={deptIndex} id={dept.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-32">

            <SectionReveal>
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px bg-border flex-1 max-w-[50px] sm:max-w-[100px]" />
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-agri-deep text-center">
                  {dept.department}
                </h2>
                <div className="h-px bg-border flex-1" />
              </div>
            </SectionReveal>

            <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-6 md:gap-x-6 md:gap-y-10">
              {dept.members.map((member: any, idx: number) => (
                <div key={idx}>
                  <div className="relative w-full group isolate flex flex-col items-center">
                    {/* Image Container */}
                    <div className="w-[85%] sm:w-[75%] aspect-[4/5] rounded-2xl overflow-hidden bg-agri-soft/30 shadow-md relative">
                      <img
                        src={getImage(member.name, member.photo_url)}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    {/* Overlapping Info Card */}
                    <Link 
                      to={`/faculty/${member.slug || encodeURIComponent(member.name)}`}
                      className="block w-[95%] sm:w-[90%] -mt-8 sm:-mt-12 relative bg-agri-deep rounded-2xl p-4 sm:p-5 shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl z-10 cursor-pointer"
                    >
                      <h3 className="text-white font-bold text-sm leading-snug mb-1 group-hover:text-agri-leaf transition-colors line-clamp-1">
                        {member.name}
                      </h3>
                      <p className="text-[#a1a1aa] text-xs font-medium mb-3 pb-3 border-b border-white/10 leading-tight line-clamp-1">
                        {member.designation || member.role || "Faculty"}
                      </p>

                      <div className="flex gap-2 mt-auto">
                        {member.email && (
                          <div className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-agri-leaf transition-all duration-300">
                            <Mail className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <div className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-agri-leaf transition-all duration-300">
                          <BookOpen className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </SectionReveal>
          </div>
        ))}

        {facultyList.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No faculty profiles found. Please add them in the admin panel.
          </div>
        )}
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
          {publicationsData.map((pub) => {
            const cardContent = (
              <>
                <div className="w-24 sm:w-32 aspect-[3/4] bg-agri-soft/20 rounded-lg flex items-center justify-center shrink-0 border border-agri-soft group-hover:scale-105 transition-transform">
                  <BookOpen className="w-10 h-10 text-agri-green opacity-40" />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-agri-leaf">{pub.type}</span>
                    {pub.link && (
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-agri-leaf transition-colors" />
                    )}
                  </div>
                  <h3 className="font-heading font-bold text-agri-deep mb-2 line-clamp-2 leading-tight group-hover:text-agri-primary">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">{pub.details}</p>
                  <p className="text-xs font-semibold text-agri-deep mt-auto">Author: {pub.author}</p>
                </div>
              </>
            );

            const commonClasses = "flex gap-6 p-6 rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-all group";

            if (pub.link) {
              return (
                <a
                  key={pub.id}
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${commonClasses} cursor-pointer hover:border-agri-leaf hover:-translate-y-1`}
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
