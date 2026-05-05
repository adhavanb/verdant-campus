import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-faculty.jpg";
import { Mail, Linkedin, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

export const getImage = (name: string, photo_url?: string | null) => {
  if (photo_url) return photo_url;
  
  const seedName = encodeURIComponent(name.replace(/Dr\.|Mr\.|Mrs\./gi, "").trim());
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seedName}&backgroundColor=e5e7eb&textColor=000000`;
};

const Faculty = () => {
  const [facultyData, setFacultyData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaculty() {
      // Fetch faculty and their departments
      const { data: faculty, error: fError } = await supabase
        .from("faculty")
        .select(`
          *,
          departments (
            name
          )
        `)
        .order("sort_order");

      if (fError) {
        console.error("Error fetching faculty:", fError);
        setLoading(false);
        return;
      }

      // Group by department
      const grouped: { [key: string]: any[] } = {};
      faculty.forEach((member: any) => {
        const deptName = member.departments?.name || "Other";
        if (!grouped[deptName]) grouped[deptName] = [];
        grouped[deptName].push(member);
      });

      const formatted = Object.keys(grouped).map(dept => ({
        department: dept,
        members: grouped[dept]
      }));

      setFacultyData(formatted);
      setLoading(false);
    }

    fetchFaculty();
  }, []);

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
        quickLinks={facultyData.map((d) => ({
          label: d.department.split(" ")[0],
          href: `#${d.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        }))}
      />

      <section id="profiles" className="container mx-auto px-6 lg:px-10 py-24 space-y-32">
        {facultyData.map((dept, deptIndex) => (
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

        {facultyData.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No faculty profiles found. Please add them in the admin panel.
          </div>
        )}
      </section>

      {/* PUBLICATIONS SECTION (Simplified for Dynamic) */}
      <section id="publications" className="container mx-auto px-6 lg:px-10 pb-24 scroll-mt-28 space-y-16">
        <SectionReveal>
          <h2 className="font-heading text-4xl font-bold text-agri-deep mb-4">Publications</h2>
          <p className="text-muted-foreground max-w-2xl">
            Research papers, journal articles, books, and conference proceedings authored by our esteemed faculty.
          </p>
        </SectionReveal>

        <div className="p-10 rounded-2xl border border-dashed border-border bg-agri-soft/10 text-center">
          <p className="text-muted-foreground italic">Comprehensive publication database will be available soon.</p>
        </div>
      </section>
    </>
  );
};

export default Faculty;
