import { useState, useMemo } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { Plus, Search, Pencil, Trash2, X, ChevronDown, BookOpen, FileText, Award, Users, Briefcase, GraduationCap, Calendar, Star } from "lucide-react";
import { facultyData } from "@/data/facultyData";
import { facultyProfilesData } from "@/data/facultyProfiles";

interface FacultyFlat {
  id: string;
  name: string;
  designation: string;
  department: string;
  email?: string;
  phone: string;
  photo_url?: string | null;
  slug: string;
}

const DEPARTMENTS = ["All Departments", ...Array.from(new Set(facultyData.map(d => d.department)))];

function ProfileModal({ faculty, onClose }: { faculty: FacultyFlat; onClose: () => void }) {
  const profileKey = faculty.slug.replace(/-/g, "");
  const profile = facultyProfilesData[profileKey] ?? {};

  const stats = [
    { label: "Books / Chapters", value: profile.books || "-", icon: BookOpen, color: "indigo" },
    { label: "Research Articles", value: profile.articles || "-", icon: FileText, color: "emerald" },
    { label: "Course Manuals", value: profile.manuals || "-", icon: GraduationCap, color: "violet" },
    { label: "Awards", value: profile.awards || "-", icon: Award, color: "amber" },
    { label: "Students Guided", value: profile.studentsGuided || "-", icon: Users, color: "sky" },
    { label: "Workshops Organized", value: profile.workshopsOrganized || "-", icon: Star, color: "rose" },
  ];

  const colorMap: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    sky: "bg-sky-50 text-sky-700 border-sky-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-br from-green-700 to-green-900 rounded-t-2xl p-6 text-white">
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 hover:bg-white/20 rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            {faculty.photo_url ? (
              <img
                src={faculty.photo_url}
                alt={faculty.name}
                className="w-20 h-20 rounded-xl object-cover object-top border-2 border-white/30 shadow-lg"
              />
            ) : (
              <div className="w-20 h-20 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">
                {faculty.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold">{faculty.name}</h2>
              <p className="text-green-200 text-sm mt-0.5">{faculty.designation}</p>
              <span className="mt-2 inline-block bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">
                {faculty.department}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map(s => (
              <div key={s.label} className={`rounded-xl border p-3 ${colorMap[s.color]}`}>
                <s.icon className="w-4 h-4 mb-1 opacity-70" />
                <p className="text-lg font-bold leading-tight">{s.value}</p>
                <p className="text-xs opacity-70 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Date of Birth", value: profile.dob, icon: Calendar },
              { label: "Experience", value: profile.experience, icon: Briefcase },
              { label: "Qualification", value: profile.qualification, icon: GraduationCap },
              { label: "Additional Quals.", value: profile.additionalQualifications, icon: Star },
              { label: "Specialization", value: profile.specialization, icon: BookOpen },
              { label: "Courses Handled", value: profile.coursesHandled, icon: FileText },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-1">
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </div>
                <p className="text-slate-800 text-sm font-medium">{value || "-"}</p>
              </div>
            ))}
          </div>

          {/* Extra details */}
          {[
            { label: "Additional Responsibilities", value: profile.responsibilities },
            { label: "Workshops / Training Attended", value: profile.workshopsAttended },
            { label: "Professional Memberships", value: profile.memberships },
            { label: "Varieties / Technology Developed", value: profile.varieties },
            { label: "Notable Achievements", value: profile.achievements },
            { label: "Others", value: profile.others },
          ].filter(d => d.value && d.value !== "-" && d.value !== "Nil" && d.value !== "NIL").map(({ label, value }) => (
            <div key={label} className="border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
              <p className="text-slate-700 text-sm">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FacultyPage() {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("All Departments");
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyFlat | null>(null);
  const [expandedDepts, setExpandedDepts] = useState<Set<string>>(new Set());

  const flatFaculty: FacultyFlat[] = facultyData.flatMap(dept =>
    dept.members.map(m => ({
      ...m,
      id: m.slug,
      phone: "-",
    }))
  );

  const filtered = useMemo(() => {
    return flatFaculty.filter(f => {
      const matchSearch =
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.department.toLowerCase().includes(search.toLowerCase()) ||
        f.designation.toLowerCase().includes(search.toLowerCase());
      const matchDept = selectedDept === "All Departments" || f.department === selectedDept ||
        facultyData.find(d => d.department === selectedDept)?.members.some(m => m.slug === f.slug);
      return matchSearch && matchDept;
    });
  }, [search, selectedDept, flatFaculty]);

  // Group by department for the table
  const grouped = useMemo(() => {
    const map: Record<string, { deptLabel: string; members: FacultyFlat[] }> = {};
    facultyData.forEach(dept => {
      const members = dept.members
        .map(m => flatFaculty.find(f => f.slug === m.slug)!)
        .filter(Boolean)
        .filter(f => filtered.includes(f));
      if (members.length > 0) {
        map[dept.department] = { deptLabel: dept.department, members };
      }
    });
    return Object.values(map);
  }, [filtered, flatFaculty]);

  const toggleDept = (dept: string) => {
    setExpandedDepts(prev => {
      const next = new Set(prev);
      if (next.has(dept)) next.delete(dept);
      else next.add(dept);
      return next;
    });
  };

  return (
    <div>
      <PageHeader
        title="Faculty Profiles"
        subtitle={`${flatFaculty.length} faculty members across ${facultyData.length} departments`}
        actions={
          <button className="bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-800 transition flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Faculty
          </button>
        }
      />

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4 flex flex-wrap items-center gap-3">
        <div className="flex-1 relative min-w-[200px] max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search faculty by name, dept…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <select
          value={selectedDept}
          onChange={e => setSelectedDept(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
        >
          {DEPARTMENTS.map(d => (
            <option key={d} value={d}>{d.length > 50 ? d.slice(0, 50) + "…" : d}</option>
          ))}
        </select>
        <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Department-grouped Table */}
      <div className="space-y-3">
        {grouped.map(({ deptLabel, members }) => {
          const isExpanded = !expandedDepts.has(deptLabel); // default expanded
          return (
            <div key={deptLabel} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              {/* Dept header */}
              <button
                onClick={() => toggleDept(deptLabel)}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-50 hover:bg-slate-100 transition text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-slate-800 text-sm">{deptLabel}</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    {members.length} member{members.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? "" : "-rotate-90"}`} />
              </button>

              {isExpanded && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
                      <tr>
                        <th className="text-left font-semibold px-5 py-3">Name</th>
                        <th className="text-left font-semibold px-4 py-3">Specialization</th>
                        <th className="text-left font-semibold px-4 py-3">Qualification</th>
                        <th className="text-left font-semibold px-4 py-3">Experience</th>
                        <th className="text-left font-semibold px-4 py-3">Articles</th>
                        <th className="text-left font-semibold px-4 py-3">Awards</th>
                        <th className="px-4 py-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {members.map(f => {
                        const profileKey = f.slug.replace(/-/g, "");
                        const profile = facultyProfilesData[profileKey] ?? {};
                        return (
                          <tr key={f.id} className="border-t border-slate-50 hover:bg-green-50/40 transition">
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-3">
                                {f.photo_url ? (
                                  <img
                                    src={f.photo_url}
                                    alt={f.name}
                                    className="w-9 h-9 rounded-lg object-cover object-top border border-slate-200"
                                  />
                                ) : (
                                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                                    {f.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                                  </div>
                                )}
                                <div>
                                  <p className="font-semibold text-slate-800">{f.name}</p>
                                  <p className="text-xs text-slate-500">{f.designation}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-slate-600 max-w-[160px] truncate" title={profile.specialization}>
                              {profile.specialization || "-"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">{profile.qualification || "-"}</td>
                            <td className="px-4 py-3 text-slate-600">{profile.experience || "-"}</td>
                            <td className="px-4 py-3">
                              <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                                {profile.articles || "0"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                                {profile.awards || "0"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => setSelectedFaculty(f)}
                                  className="px-2.5 py-1 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition"
                                >
                                  View
                                </button>
                                <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition">
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}

        {grouped.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No faculty members match your search.</p>
          </div>
        )}
      </div>

      {/* Profile Modal */}
      {selectedFaculty && (
        <ProfileModal faculty={selectedFaculty} onClose={() => setSelectedFaculty(null)} />
      )}
    </div>
  );
}
