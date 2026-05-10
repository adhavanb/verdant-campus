import { useState, useMemo, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Search, Pencil, Trash2, X, ChevronDown, BookOpen, FileText, Award, Users, Image, Briefcase, GraduationCap, Calendar, Star, Upload } from "lucide-react";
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

function FacultyFormModal({ 
  member, 
  onClose, 
  onSave 
}: { 
  member: any; 
  onClose: () => void; 
  onSave: (data: any) => void 
}) {
  const [formData, setFormData] = useState({
    name: member?.name || "",
    designation: member?.designation || "",
    department: member?.department || "",
    college: member?.college || "JKKMCAS",
    dob_age: member?.dob_age || "",
    qualification: member?.qualification || "",
    additional_quals: member?.additional_quals || "",
    specialization: member?.specialization || "",
    students_guided: member?.students_guided || "",
    experience: member?.experience || "",
    courses_handled: member?.courses_handled || "",
    achievements: member?.achievements || "",
    books_chapters: member?.books_chapters || "",
    research_articles: member?.research_articles || "",
    course_manuals: member?.course_manuals || "",
    varieties_tech: member?.varieties_tech || "",
    awards: member?.awards || "",
    responsibilities: member?.responsibilities || "",
    workshops_organized: member?.workshops_organized || "",
    workshops_attended: member?.workshops_attended || "",
    memberships: member?.memberships || "",
    others: member?.others || "",
    photo_url: member?.photo_url || ""
  });

  const handleUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, {
      method: "POST",
      body: fd
    });
    const result = await res.json();
    if (result.status === "success") {
      setFormData({ ...formData, photo_url: result.url });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-green-800 text-white shrink-0">
          <h2 className="font-bold">{member ? "Edit Professional Profile" : "Add New Faculty"}</h2>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-8 bg-slate-50/30">
          {/* Section 1: Basic & Personal */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-emerald-700 uppercase tracking-widest border-b pb-2">1. Basic & Personal Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Name & Designation</label>
                <div className="flex gap-2">
                   <input className="w-1/2 mt-1 p-2 border rounded-lg text-sm" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                   <input className="w-1/2 mt-1 p-2 border rounded-lg text-sm" placeholder="Designation" value={formData.designation} onChange={e => setFormData({...formData, designation: e.target.value})} />
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Department & College</label>
                <div className="flex gap-2">
                   <input className="w-1/2 mt-1 p-2 border rounded-lg text-sm" placeholder="Dept" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
                   <input className="w-1/2 mt-1 p-2 border rounded-lg text-sm" placeholder="College" value={formData.college} onChange={e => setFormData({...formData, college: e.target.value})} />
                </div>
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Photo Upload / URL</label>
                <div className="flex gap-2">
                   <input className="flex-1 mt-1 p-2 border rounded-lg text-sm" value={formData.photo_url} onChange={e => setFormData({...formData, photo_url: e.target.value})} />
                   <input type="file" id="photo-upload" className="hidden" onChange={e => e.target.files?.[0] && handleUpload(e.target.files[0])} />
                   <label htmlFor="photo-upload" className="mt-1 bg-slate-100 p-2 rounded-lg cursor-pointer hover:bg-slate-200"><Upload className="w-4 h-4" /></label>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Educational */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-emerald-700 uppercase tracking-widest border-b pb-2">2. Educational & Specialization</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Educational Qualification</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.qualification} onChange={e => setFormData({...formData, qualification: e.target.value})} />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Additional Qualifications (NET, PGD, MBA, etc.)</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.additional_quals} onChange={e => setFormData({...formData, additional_quals: e.target.value})} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Specialization</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Experience (Years)</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Section 3: Teaching & Guidance */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-emerald-700 uppercase tracking-widest border-b pb-2">3. Teaching & Students</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">No. of Students Guided</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.students_guided} onChange={e => setFormData({...formData, students_guided: e.target.value})} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Courses Handled</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.courses_handled} onChange={e => setFormData({...formData, courses_handled: e.target.value})} />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Notable Achievements So Far</label>
                <textarea className="w-full mt-1 p-2 border rounded-lg text-sm" rows={2} value={formData.achievements} onChange={e => setFormData({...formData, achievements: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Section 4: Research Outputs */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-emerald-700 uppercase tracking-widest border-b pb-2">4. Research & Publications (Nos.)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Books / Chapters</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.books_chapters} onChange={e => setFormData({...formData, books_chapters: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Articles</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.research_articles} onChange={e => setFormData({...formData, research_articles: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Manuals</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.course_manuals} onChange={e => setFormData({...formData, course_manuals: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Tech / Varieties</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.varieties_tech} onChange={e => setFormData({...formData, varieties_tech: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Awards (Nos.)</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.awards} onChange={e => setFormData({...formData, awards: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Section 5: Professional Development */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-emerald-700 uppercase tracking-widest border-b pb-2">5. Professional Development</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Additional Responsibilities</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.responsibilities} onChange={e => setFormData({...formData, responsibilities: e.target.value})} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Workshops Organized (Nos.)</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.workshops_organized} onChange={e => setFormData({...formData, workshops_organized: e.target.value})} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Workshops Attended (Nos.)</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.workshops_attended} onChange={e => setFormData({...formData, workshops_attended: e.target.value})} />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Professional Body Memberships</label>
                <textarea className="w-full mt-1 p-2 border rounded-lg text-sm" rows={2} value={formData.memberships} onChange={e => setFormData({...formData, memberships: e.target.value})} />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Others if Any</label>
                <input className="w-full mt-1 p-2 border rounded-lg text-sm" value={formData.others} onChange={e => setFormData({...formData, others: e.target.value})} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t bg-slate-50 shrink-0">
          <button 
            onClick={() => onSave(formData)}
            className="w-full bg-emerald-700 text-white py-3 rounded-xl font-bold hover:bg-emerald-800 transition shadow-lg"
          >
            {member ? "Update Professional Profile" : "Create Faculty Record"}
          </button>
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
  const [facultyList, setFacultyList] = useState<FacultyFlat[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canAdd = isSuperAdmin || isAdmin || isEditor;
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin || isAdmin;

  useEffect(() => {
    fetch(`${API_BASE_URL}/api.php`)
      .then(res => res.json())
      .then(data => {
        // Map DB fields to the expected format if necessary
        const mappedData = data.map((f: any) => ({
          ...f,
          id: f.id.toString(),
          phone: f.phone || "-",
        }));
        setFacultyList(mappedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch faculty:", err);
        setLoading(false);
      });
  }, []);

  const syncImages = async () => {
    if (!window.confirm("This will match faculty names with local images and update the database. Proceed?")) return;
    
    setLoading(true);
    const flatData = facultyData.flatMap(d => d.members);
    let updatedCount = 0;

    for (const f of facultyList) {
      const normalizedDBName = f.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      const match = flatData.find(m => m.name.toLowerCase().replace(/[^a-z0-9]/g, "") === normalizedDBName);
      
      if (match && match.photo_url && f.photo_url !== match.photo_url) {
        try {
          const res = await fetch(`${API_BASE_URL}/api.php`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...f, photo_url: match.photo_url })
          });
          const result = await res.json();
          if (result.status === "success") {
            updatedCount++;
          }
        } catch (err) {
          console.error(`Failed to update ${f.name}:`, err);
        }
      }
    }

    alert(`Sync completed! Updated ${updatedCount} faculty members.`);
    // Refresh list
    fetch(`${API_BASE_URL}/api.php`)
      .then(res => res.json())
      .then(data => {
        setFacultyList(data.map((f: any) => ({ ...f, id: f.id.toString(), phone: f.phone || "-" })));
        setLoading(false);
      });
  };

  const filtered = useMemo(() => {
    return facultyList.filter(f => {
      const matchSearch =
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.department.toLowerCase().includes(search.toLowerCase()) ||
        f.designation.toLowerCase().includes(search.toLowerCase());
      const matchDept = selectedDept === "All Departments" || f.department === selectedDept;
      return matchSearch && matchDept;
    });
  }, [search, selectedDept, facultyList]);

  // Group by department for the table
  const grouped = useMemo(() => {
    const map: Record<string, { deptLabel: string; members: FacultyFlat[] }> = {};
    filtered.forEach(f => {
      if (!map[f.department]) {
        map[f.department] = { deptLabel: f.department, members: [] };
      }
      map[f.department].members.push(f);
    });
    return Object.values(map);
  }, [filtered]);

  const handleSave = async (data: any) => {
    const method = editingMember ? "PUT" : "POST";
    const body = editingMember ? { ...data, id: editingMember.id } : data;

    try {
      const res = await fetch(`${API_BASE_URL}/api.php`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const result = await res.json();
      
      if (result.status === "success") {
        if (editingMember) {
          setFacultyList(prev => prev.map(f => f.id === editingMember.id ? { ...f, ...data } : f));
        } else {
          setFacultyList(prev => [...prev, { ...data, id: result.id.toString(), slug: data.name.toLowerCase().replace(/ /g, "-") }]);
        }
        setIsFormOpen(false);
        setEditingMember(null);
      }
    } catch (err) {
      alert("Error saving faculty member.");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this faculty member?")) {
      try {
        await fetch(`${API_BASE_URL}/api.php?id=${id}`, {
          method: "DELETE",
        });
        setFacultyList(prev => prev.filter(f => f.id !== id));
      } catch (err) {
        alert("Failed to delete faculty member.");
      }
    }
  };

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
        subtitle={`${facultyList.length} faculty members stored in database`}
        actions={canEdit && (
          <div className="flex gap-2">
            <button 
              onClick={syncImages}
              className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Image className="w-4 h-4" /> Sync Images
            </button>
            <button 
              onClick={() => { setEditingMember(null); setIsFormOpen(true); }}
              className="bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-800 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Faculty
            </button>
          </div>
        )}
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
                                    src={getFullUrl(f.photo_url)}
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
                                {canEdit && (
                                  <button 
                                    onClick={() => { setEditingMember(f); setIsFormOpen(true); }}
                                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                {canDelete && (
                                  <button 
                                    onClick={() => handleDelete(f.id)}
                                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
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

      {/* Form Modal */}
      {isFormOpen && (
        <FacultyFormModal 
          member={editingMember} 
          onClose={() => setIsFormOpen(false)} 
          onSave={handleSave} 
        />
      )}

      {/* Profile Modal */}
      {selectedFaculty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedFaculty(null)}>
           <div className="bg-white p-8 rounded-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
              <h2 className="text-2xl font-bold mb-4">{selectedFaculty.name}</h2>
              <p className="text-slate-500 mb-6">{selectedFaculty.designation}</p>
              <button onClick={() => setSelectedFaculty(null)} className="w-full bg-slate-100 py-2 rounded-lg">Close</button>
           </div>
        </div>
      )}
    </div>
  );
}
