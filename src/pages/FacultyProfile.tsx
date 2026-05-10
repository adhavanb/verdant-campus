import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, User, Award, GraduationCap, BookOpen, Star, Briefcase, Mail, ShieldCheck } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";
import SectionReveal from "@/components/SectionReveal";
import { getImage } from "@/utils/facultyUtils";

export default function FacultyProfile() {
  const { name: slug } = useParams();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api.php`)
      .then(res => res.json())
      .then(data => {
        const found = data.find((m: any) => m.slug === slug);
        setMember(found);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching profile:", err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0f9f1]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-emerald-900 font-bold animate-pulse">Loading Profile...</p>
      </div>
    </div>
  );

  if (!member) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#f0f9f1]">
      <h2 className="text-3xl font-bold text-emerald-900">Profile Not Found</h2>
      <Link to="/faculty" className="bg-emerald-700 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-emerald-800 transition">
        ← Back to Faculty List
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8faf8]">
      {/* Premium Header Banner */}
      <div className="h-[250px] md:h-[400px] bg-gradient-to-br from-emerald-900 via-emerald-800 to-green-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="container mx-auto px-6 h-full flex items-start pt-24 md:pt-32">
          <Link to="/faculty" className="flex items-center gap-2 text-emerald-100 hover:text-white transition-all bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full text-sm font-bold border border-white/20 shadow-xl">
            <ArrowLeft className="w-4 h-4" /> Back to Faculty
          </Link>
        </div>
      </div>

      {/* Profile Container */}
      <div className="container mx-auto px-6 lg:px-10 -mt-24 md:mt-[-160px] pb-24 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left: Professional Card */}
          <div className="lg:w-[32%] shrink-0">
            <SectionReveal>
              <div className="bg-white rounded-[2rem] shadow-2xl border border-emerald-50 overflow-hidden sticky top-24">
                <div className="p-8 flex flex-col items-center text-center">
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-emerald-600 rounded-[2.5rem] opacity-20 blur-xl group-hover:opacity-40 transition-opacity"></div>
                    <div className="w-56 h-64 rounded-[2rem] overflow-hidden relative border-4 border-white shadow-xl bg-slate-50">
                      <img src={getFullUrl(getImage(member.name, member.photo_url))} className="w-full h-full object-cover object-top" />
                    </div>
                  </div>
                  
                  <div className="mt-8 space-y-2">
                    <h1 className="text-3xl font-black text-emerald-950 leading-tight">{member.name}</h1>
                    <div className="inline-flex bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-xl font-bold text-xs uppercase tracking-widest border border-emerald-100">
                      {member.designation}
                    </div>
                    <p className="text-slate-500 font-bold text-sm">{member.department}</p>
                    <p className="text-emerald-600/70 text-xs font-black uppercase tracking-tighter italic">{member.college}</p>
                  </div>

                  <div className="w-full h-px bg-slate-100 my-8"></div>

                  <div className="w-full grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                      <p className="text-[10px] text-slate-400 font-black uppercase mb-1">Experience</p>
                      <p className="text-xl font-black text-emerald-900">{member.experience || "0"}+ Yrs</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                      <p className="text-[10px] text-slate-400 font-black uppercase mb-1">Students</p>
                      <p className="text-xl font-black text-emerald-900">{member.students_guided || "0"}</p>
                    </div>
                  </div>

                  {member.dob_age && (
                    <div className="mt-6 flex items-center gap-2 text-slate-400 text-xs font-bold">
                      <Mail className="w-4 h-4" /> {member.email || "No Email Provided"}
                    </div>
                  )}
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right: Detailed Content */}
          <div className="flex-1 space-y-8">
            {/* Academic Highlights */}
            <SectionReveal delay={0.1}>
              <div className="bg-white rounded-[2rem] shadow-xl p-8 lg:p-12 border border-slate-50">
                <div className="flex items-center gap-4 mb-10 pb-4 border-b border-emerald-50">
                  <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-emerald-950">Academic Credentials</h2>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Educational Background & Specialization</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <InfoCard label="Educational Qualification" value={member.qualification} icon={ShieldCheck} />
                  <InfoCard label="Additional Qualifications" value={member.additional_quals} icon={Star} />
                  <InfoCard label="Core Specialization" value={member.specialization} icon={BookOpen} />
                  <InfoCard label="Date of Birth & Age" value={member.dob_age} icon={User} />
                </div>
              </div>
            </SectionReveal>

            {/* Research & Publications */}
            <SectionReveal delay={0.2}>
              <div className="bg-emerald-950 rounded-[2rem] shadow-xl p-8 lg:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-10 pb-4 border-b border-white/10">
                    <div className="p-3 bg-white text-emerald-950 rounded-2xl shadow-lg">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black">Research & Publications</h2>
                      <p className="text-xs text-emerald-400/70 font-bold uppercase tracking-widest mt-1">Contribution to Academic Science</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <StatCard label="Books/Chapters" value={member.books_chapters} />
                    <StatCard label="Research Articles" value={member.research_articles} />
                    <StatCard label="Course Manuals" value={member.course_manuals} />
                    <StatCard label="Tech/Varieties" value={member.varieties_tech} />
                    <StatCard label="Awards Won" value={member.awards} />
                    <StatCard label="Students Guided" value={member.students_guided} />
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Extra Details */}
            <SectionReveal delay={0.3}>
              <div className="bg-white rounded-[2rem] shadow-xl p-8 lg:p-12 border border-slate-50">
                <div className="flex items-center gap-4 mb-10 pb-4 border-b border-emerald-50">
                  <div className="p-3 bg-amber-500 rounded-2xl text-white shadow-lg">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-emerald-950">Notable Achievements</h2>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Awards, Honors & Responsibilities</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <TextSection label="Key Achievements" value={member.achievements} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <TextSection label="Additional Responsibilities" value={member.responsibilities} />
                    <TextSection label="Workshops Organized" value={member.workshops_organized} />
                    <TextSection label="Workshops Attended" value={member.workshops_attended} />
                    <TextSection label="Memberships" value={member.memberships} />
                  </div>
                </div>
              </div>
            </SectionReveal>

          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value, icon: Icon }: any) {
  if (!value || value === "—" || value === "Nil") return null;
  return (
    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start gap-4 hover:bg-emerald-50/30 transition-colors">
      <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 text-emerald-600">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] text-slate-400 font-black uppercase mb-1">{label}</p>
        <p className="text-emerald-950 font-bold text-sm leading-snug">{value}</p>
      </div>
    </div>
  );
}

function StatCard({ label, value }: any) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-3xl text-center backdrop-blur-sm">
      <p className="text-3xl font-black text-white mb-2">{value || "0"}</p>
      <p className="text-[9px] text-emerald-400 font-black uppercase tracking-widest">{label}</p>
    </div>
  );
}

function TextSection({ label, value }: any) {
  if (!value || value === "—" || value === "Nil") return null;
  return (
    <div className="space-y-2">
      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{label}</p>
      <p className="text-emerald-950 font-bold text-sm leading-relaxed">{value}</p>
    </div>
  );
}
