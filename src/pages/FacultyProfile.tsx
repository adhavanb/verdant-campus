import { useParams, Link } from "react-router-dom";
import { ArrowLeft, User, Award, BookOpen, Briefcase, GraduationCap, Calendar } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { getImage } from "./Faculty";
import { facultyData } from "@/data/facultyData";
import { facultyProfilesData } from "@/data/facultyProfiles";

export default function FacultyProfile() {
  const { name: slugParam } = useParams();

  // Find member from all departments
  const member = facultyData.flatMap(d => d.members).find(m => m.slug === slugParam);

  if (!member) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#f8fcf9]">
        <p className="text-xl font-semibold text-agri-deep">Faculty profile not found.</p>
        <Link to="/faculty" className="text-agri-leaf underline">← Back to Faculty</Link>
      </div>
    );
  }

  // facultyProfilesData keys have no dashes; slugs do — normalize before lookup
  const profileKey = member.slug.replace(/-/g, "");
  const p = facultyProfilesData[profileKey] ?? {};

  // Find which department this member belongs to
  const dept = facultyData.find(d => d.members.some(m => m.slug === member.slug));

  return (
    <div className="min-h-screen bg-[#f8fcf9] pb-24">
      {/* Hero Banner */}
      <div className="bg-agri-deep pt-32 pb-48 px-6 lg:px-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #4ade80 0%, transparent 60%)" }} />
        <div className="container mx-auto relative z-10">
          <Link to="/faculty" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Faculty
          </Link>
        </div>
        
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} 
        />
      </div>

      {/* Profile Card */}
      <div className="container mx-auto px-6 lg:px-10 -mt-36 relative z-10">
        <SectionReveal>
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-border">

            {/* Left Sidebar */}
            <div className="w-full lg:w-[28%] bg-agri-soft/20 p-8 flex flex-col items-center text-center border-r border-border">
              <div className="w-48 h-56 rounded-2xl overflow-hidden shadow-xl mb-6 border-4 border-white bg-white">
                <img
                  src={getImage(member.name, member.photo_url)}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h1 className="text-2xl font-bold text-agri-deep mb-2 font-heading leading-tight">{member.name}</h1>
              <span className="px-4 py-1.5 bg-agri-leaf text-white text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                {member.designation}
              </span>
              <p className="text-muted-foreground text-sm font-medium mb-1">{dept?.department}</p>
              {p.dob && (
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                  <Calendar className="w-3.5 h-3.5" /> {p.dob}
                </p>
              )}

              {/* Quick Stats — show numeric counts only */}
              <div className="mt-6 w-full grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "Experience", value: extractNumber(p.experience) || "—" },
                  { label: "Courses", value: extractNumber(p.coursesHandled) || "—" },
                  { label: "Manuals", value: extractNumber(p.manuals) || "—" },
                ].map(s => (
                  <div key={s.label} className="bg-white rounded-xl px-2 py-3 border border-agri-soft/50 shadow-sm">
                    <p className="text-xl font-bold text-agri-deep leading-tight">{s.value}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-[72%] p-8 lg:p-12 space-y-10">

              <Section icon={User} title="Personal & Academic Overview">
                <Field label="Qualification" value={p.qualification} />
                <Field label="Additional Qualifications" value={p.additionalQualifications} />
                <Field label="Specialization" value={p.specialization} />
                <Field label="Experience" value={p.experience} />
              </Section>

              <Section icon={GraduationCap} title="Teaching & Research">
                <Stat label="Courses Handled" value={p.coursesHandled} />
                <Stat label="Students Guided" value={p.studentsGuided} />
                <Stat label="Books / Chapters" value={p.books} />
                <Stat label="Research Articles" value={p.articles} />
                <Stat label="Course Manuals" value={p.manuals} />
                <Stat label="Tech / Varieties" value={p.varieties} />
              </Section>

              {(p.achievements || p.awards) && (
                <Section icon={Award} title="Achievements & Awards">
                  <Field label="Notable Achievements" value={p.achievements} />
                  <Field label="Awards" value={p.awards} />
                  <Field label="Additional Responsibilities" value={p.responsibilities} />
                </Section>
              )}

              <Section icon={Briefcase} title="Professional Development">
                <Field label="Workshops Organized" value={p.workshopsOrganized} />
                <Field label="Workshops / Training Attended" value={p.workshopsAttended} />
                <Field label="Professional Memberships" value={p.memberships} />
                {p.others && p.others !== "-" && p.others !== "Nil" && p.others !== "NIL" && (
                  <Field label="Others" value={p.others} />
                )}
              </Section>

            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}

function extractNumber(v?: string): string {
  if (!v) return "";
  const m = String(v).match(/\d+/);
  return m ? m[0] : "";
}

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-agri-deep mb-6 flex items-center gap-3 pb-4 border-b border-border">
        <Icon className="w-6 h-6 text-agri-leaf" /> {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!value || value === "-" || value === "Nil" || value === "NIL") return null;
  return (
    <div className="space-y-1 col-span-1">
      <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{label}</p>
      <p className="font-semibold text-agri-deep text-sm">{value}</p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value?: string }) {
  const display = (!value || value === "-" || value === "Nil" || value === "NIL") ? "—" : value;
  return (
    <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50 text-center">
      <h4 className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">{label}</h4>
      <p className="text-xl font-bold text-agri-deep leading-tight">{display}</p>
    </div>
  );
}
