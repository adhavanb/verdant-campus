import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, User, GraduationCap, Award, BookOpen, Briefcase, FileText, CalendarDays, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import SectionReveal from "@/components/SectionReveal";
import { getImage } from "./Faculty";

export default function FacultyProfile() {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name || "");
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("faculty")
        .select("*, department:departments(name)")
        .eq("slug", name) // Searching by slug
        .maybeSingle();
      
      if (!error && data) {
        setProfile(data);
      } else if (!data) {
        // Fallback for older links or unsaved slugs
        const decodedName = decodeURIComponent(name || "");
        const { data: fallbackData } = await supabase
          .from("faculty")
          .select("*, department:departments(name)")
          .eq("name", decodedName)
          .maybeSingle();
        if (fallbackData) setProfile(fallbackData);
      }
      setLoading(false);
    };
    if (name) fetchProfile();
  }, [name]);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading...</div>;
  }

  if (!profile) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-agri-deep mb-4">Faculty not found</h2>
        <Link to="/faculty" className="text-agri-leaf hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Faculty Directory
        </Link>
      </div>
    );
  }

  const p = profile.profile_details || {};
  const deptName = profile.department?.name || "Unknown Department";

  const profileDetails = {
    dob: p.dob || "-",
    qualification: p.qualification || "-",
    additionalQualifications: p.additionalQualifications || "-",
    specialization: p.specialization || profile.designation || "-",
    studentsGuided: p.studentsGuided || "-",
    experience: profile.experience || "-",
    coursesHandled: p.coursesHandled || "-",
    achievements: p.achievements || "-",
    books: p.books || "-",
    articles: p.articles || "-",
    manuals: p.manuals || "-",
    varieties: p.varieties || "-",
    awards: p.awards || "-",
    responsibilities: p.responsibilities || "-",
    workshopsOrganized: p.workshopsOrganized || "-",
    workshopsAttended: p.workshopsAttended || "-",
    memberships: p.memberships || "-",
    others: p.others || "-"
  };

  return (
    <div className="min-h-screen bg-[#f8fcf9] pb-24">
      {/* Dynamic Header */}
      <div className="bg-agri-deep pt-32 pb-48 px-6 lg:px-10 relative">
        <div className="container mx-auto">
          <Link to="/faculty" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Faculty
          </Link>
        </div>
        
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} 
        />
      </div>

      {/* Main Content Overlapping Header */}
      <div className="container mx-auto px-6 lg:px-10 -mt-36 relative z-10">
        <SectionReveal>
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-border">
            
            {/* Left Sidebar - Photo & Basic Info */}
            <div className="w-full lg:w-[30%] xl:w-[25%] bg-agri-soft/30 p-8 flex flex-col items-center text-center border-r border-border shrink-0">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-xl mb-6 border-4 border-white bg-white">
                <img 
                  src={profile.photo_url || getImage(profile.name)} 
                  alt={profile.name} 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h1 className="text-2xl font-bold text-agri-deep mb-2 font-heading leading-tight">
                {profile.name}
              </h1>
              <span className="px-4 py-1.5 bg-agri-leaf text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                {profile.designation || "Faculty"}
              </span>
              <p className="text-muted-foreground font-medium mb-1">{deptName}</p>
              <p className="text-sm text-muted-foreground">JKKMCAS</p>

              <div className="mt-8 w-full space-y-3">
                <a href={`mailto:${profile.email}`} className="w-full py-3 px-4 bg-agri-deep text-white rounded-xl font-medium hover:bg-agri-green transition-colors flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" /> Email Professor
                </a>
                <button className="w-full py-3 px-4 bg-white text-agri-deep border border-agri-deep/20 rounded-xl font-medium hover:bg-agri-soft/50 transition-colors flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" /> Download Resume
                </button>
              </div>
            </div>

            {/* Right Content - Detailed Resume Sections */}
            <div className="w-full lg:w-[70%] xl:w-[75%] p-8 lg:p-12 space-y-12">
              
              {/* Section 1: Personal & Academic Overview */}
              <div>
                <h2 className="text-xl font-bold text-agri-deep mb-6 flex items-center gap-3 pb-4 border-b border-border">
                  <User className="w-6 h-6 text-agri-leaf" /> Personal & Academic Overview
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Date of Birth & Age</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.dob}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Educational Qualification</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.qualification}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Additional Qualifications</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.additionalQualifications}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Specialization</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.specialization}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.experience}</p>
                  </div>
                </div>
              </div>

              {/* Section 2: Teaching & Research */}
              <div>
                <h2 className="text-xl font-bold text-agri-deep mb-6 flex items-center gap-3 pb-4 border-b border-border">
                  <BookOpen className="w-6 h-6 text-agri-leaf" /> Teaching & Research Profile
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50">
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Courses Handled</h4>
                    <p className="text-xl font-bold text-agri-deep">{profileDetails.coursesHandled}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50">
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Students Guided</h4>
                    <p className="text-xl font-bold text-agri-deep">{profileDetails.studentsGuided}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50">
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Course Manuals</h4>
                    <p className="text-xl font-bold text-agri-deep">{profileDetails.manuals}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50">
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Books / Chapters</h4>
                    <p className="text-xl font-bold text-agri-deep">{profileDetails.books}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50">
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Research Articles</h4>
                    <p className="text-xl font-bold text-agri-deep">{profileDetails.articles}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-agri-soft/20 border border-agri-soft/50">
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Tech Developed</h4>
                    <p className="text-xl font-bold text-agri-deep">{profileDetails.varieties}</p>
                  </div>
                </div>
              </div>

              {/* Section 3: Achievements & Responsibilities */}
              <div>
                <h2 className="text-xl font-bold text-agri-deep mb-6 flex items-center gap-3 pb-4 border-b border-border">
                  <Award className="w-6 h-6 text-agri-leaf" /> Achievements & Responsibilities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Notable Achievements</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.achievements}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Awards</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.awards}</p>
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <p className="text-sm text-muted-foreground">Additional Responsibilities</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.responsibilities}</p>
                  </div>
                </div>
              </div>

              {/* Section 4: Professional Development */}
              <div>
                <h2 className="text-xl font-bold text-agri-deep mb-6 flex items-center gap-3 pb-4 border-b border-border">
                  <Briefcase className="w-6 h-6 text-agri-leaf" /> Professional Development
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Workshops/Seminars Organized</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.workshopsOrganized}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Workshops/Seminars Attended</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.workshopsAttended}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Membership in Professional Bodies</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.memberships}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Others (if any)</p>
                    <p className="font-semibold text-agri-deep">{profileDetails.others}</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
