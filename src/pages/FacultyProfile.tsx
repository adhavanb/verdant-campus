import { useParams, Link } from "react-router-dom";
import { ArrowLeft, User, Award, BookOpen, Briefcase, Mail } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { getImage } from "./Faculty";

const PROFILES: Record<string, any> = {
  "r-kumar": { name: "Dr. R. Kumar", designation: "Professor", department: "Crop Management", email: "kumar@jkkmcas.edu" },
  "s-priya": { name: "Dr. S. Priya", designation: "Associate Professor", department: "Horticulture", email: "priya@jkkmcas.edu" },
  "a-vivek": { name: "Dr. A. Vivek", designation: "Assistant Professor", department: "Crop Protection", email: "vivek@jkkmcas.edu" },
  "k-suresh": { name: "Dr. K. Suresh", designation: "Assistant Professor", department: "Crop Management", email: "suresh@jkkmcas.edu" },
};

export default function FacultyProfile() {
  const { name } = useParams();
  const profile = PROFILES[name ?? ""] ?? PROFILES["r-kumar"];

  const d = {
    qualification: "Ph.D. in Agricultural Science", specialization: profile.designation,
    studentsGuided: "12", experience: "15 years", coursesHandled: "8",
    achievements: "Best Researcher 2024", books: "3", articles: "24", manuals: "5",
    varieties: "2", awards: "ICAR Recognition", responsibilities: "Departmental Coordinator",
    workshopsOrganized: "6", workshopsAttended: "20", memberships: "ISA, ISPP", others: "—",
  };

  return (
    <div className="min-h-screen bg-[#f8fcf9] pb-24">
      <div className="bg-agri-deep pt-32 pb-48 px-6 lg:px-10 relative">
        <div className="container mx-auto">
          <Link to="/faculty" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Faculty
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-6 lg:px-10 -mt-36 relative z-10">
        <SectionReveal>
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-border">
            <div className="w-full lg:w-[30%] bg-agri-soft/30 p-8 flex flex-col items-center text-center border-r border-border">
              <div className="w-48 h-48 rounded-full overflow-hidden shadow-xl mb-6 border-4 border-white bg-white">
                <img src={getImage(profile.name)} alt={profile.name} className="w-full h-full object-cover" />
              </div>
              <h1 className="text-2xl font-bold text-agri-deep mb-2 font-heading">{profile.name}</h1>
              <span className="px-4 py-1.5 bg-agri-leaf text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                {profile.designation}
              </span>
              <p className="text-muted-foreground font-medium mb-1">{profile.department}</p>
              <a href={`mailto:${profile.email}`} className="mt-6 w-full py-3 px-4 bg-agri-deep text-white rounded-xl font-medium flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" /> Email
              </a>
            </div>
            <div className="w-full lg:w-[70%] p-8 lg:p-12 space-y-12">
              <Section icon={User} title="Personal & Academic Overview">
                <Field label="Qualification" value={d.qualification} />
                <Field label="Specialization" value={d.specialization} />
                <Field label="Experience" value={d.experience} />
              </Section>
              <Section icon={BookOpen} title="Teaching & Research">
                <Stat label="Courses Handled" value={d.coursesHandled} />
                <Stat label="Students Guided" value={d.studentsGuided} />
                <Stat label="Books / Chapters" value={d.books} />
                <Stat label="Research Articles" value={d.articles} />
                <Stat label="Course Manuals" value={d.manuals} />
                <Stat label="Tech Developed" value={d.varieties} />
              </Section>
              <Section icon={Award} title="Achievements">
                <Field label="Notable" value={d.achievements} />
                <Field label="Awards" value={d.awards} />
                <Field label="Responsibilities" value={d.responsibilities} />
              </Section>
              <Section icon={Briefcase} title="Professional Development">
                <Field label="Workshops Organized" value={d.workshopsOrganized} />
                <Field label="Workshops Attended" value={d.workshopsAttended} />
                <Field label="Memberships" value={d.memberships} />
              </Section>
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, children }: any) {
  return (
    <div>
      <h2 className="text-xl font-bold text-agri-deep mb-6 flex items-center gap-3 pb-4 border-b border-border">
        <Icon className="w-6 h-6 text-agri-leaf" /> {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">{children}</div>
    </div>
  );
}
function Field({ label, value }: any) {
  return <div className="space-y-1"><p className="text-sm text-muted-foreground">{label}</p><p className="font-semibold text-agri-deep">{value}</p></div>;
}
function Stat({ label, value }: any) {
  return <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50"><h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{label}</h4><p className="text-xl font-bold text-agri-deep">{value}</p></div>;
}
