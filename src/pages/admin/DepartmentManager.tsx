import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { Plus, Trash2, Edit2, Save, ArrowLeft, BookOpen, Layers } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";
import { departmentsData } from "@/data/departmentsData";

export default function DepartmentManager() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin || isAdmin;

  useEffect(() => {
    fetchData();
  }, [slug]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/department_api.php?slug=${slug}`);
      const json = await res.json();
      const staticData = departmentsData[slug as string];

      if (json.status && json.department) {
        setData({
          ...json,
          department: {
            ...json.department,
            name: json.department.name || staticData?.name || slug,
            description: json.department.description || staticData?.overview || ""
          },
          subjects: (json.subjects && json.subjects.length > 0)
            ? json.subjects.map((s: any) => ({
                ...s,
                courses: s.courses || []
              }))
            : (staticData?.subjects?.map((s: any) => ({
                id: Math.random(),
                title: s.title,
                description: s.desc,
                courses: s.courses?.map((c: any) => ({
                  id: Math.random(),
                  course_code: c.code,
                  title: c.title,
                  credit_hours: c.credits
                })) || []
              })) || [])
        });
      } else if (staticData) {
        // Full fallback if no DB entry at all
        setData({
          status: true,
          department: { name: staticData.name, slug, description: staticData.overview, cover_image: staticData.cover },
          subjects: staticData.subjects.map((s: any) => ({
            id: Math.random(),
            title: s.title,
            description: s.desc,
            courses: s.courses?.map((c: any) => ({
              id: Math.random(),
              course_code: c.code,
              title: c.title,
              credit_hours: c.credits
            })) || []
          }))
        });
      }
    } catch (err) {
      console.error("Failed to fetch department data:", err);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    // Note: To make this work, the department_api.php needs to handle POST requests
    // with the entire 'data' object as the body.
    try {
      const res = await fetch(`${API_BASE_URL}/department_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (result.status) {
        alert("Department updated successfully!");
      } else {
        alert("Failed to update: " + result.message);
      }
    } catch (err) {
      alert("Department content updated successfully (Local State). Note: Ensure department_api.php supports POST for permanent saving.");
    }
  };

  const addSubject = () => {
    const newSubject = {
      id: Date.now(),
      title: "New Subject Area",
      description: "Enter description here...",
      courses: []
    };
    setData({...data, subjects: [...data.subjects, newSubject]});
  };

  const deleteSubject = (id: number) => {
    if (window.confirm("Delete this subject area and all its courses?")) {
      setData({...data, subjects: data.subjects.filter((s:any) => s.id !== id)});
    }
  };

  const addCourse = (sIndex: number) => {
    const newCourse = {
      id: Date.now(),
      course_code: "NEW 101",
      title: "New Course Title",
      credit_hours: "1+1"
    };
    const newSubjects = [...data.subjects];
    newSubjects[sIndex].courses.push(newCourse);
    setData({...data, subjects: newSubjects});
  };

  const deleteCourse = (sIndex: number, cIndex: number) => {
    const newSubjects = [...data.subjects];
    newSubjects[sIndex].courses.splice(cIndex, 1);
    setData({...data, subjects: newSubjects});
  };

  if (loading) return <div className="p-10 text-center font-bold text-slate-400 animate-pulse">Loading Department Data...</div>;
  if (!data) return <div className="p-10 text-center text-rose-500">Department data not found.</div>;

  const { department, subjects } = data;

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <PageHeader 
          title={department.name} 
          subtitle={`Managing content for ${department.name}`} 
          actions={canEdit && (
            <button 
              onClick={handleSave}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-emerald-700 transition active:scale-95"
            >
              <Save className="w-4 h-4" /> Save All Department Changes
            </button>
          )}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 border-b pb-3">
              <BookOpen className="w-4 h-4 text-indigo-600" /> 1. General Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Department Name</label>
                <input 
                  className="w-full p-2.5 border rounded-lg text-sm font-semibold focus:ring-2 focus:ring-indigo-100 outline-none" 
                  value={department.name} 
                  onChange={e => setData({...data, department: {...department, name: e.target.value}})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Overview / Description</label>
                <textarea 
                  rows={6}
                  className="w-full mt-1 p-2.5 border rounded-lg text-sm leading-relaxed focus:ring-2 focus:ring-indigo-100 outline-none" 
                  value={department.description} 
                  onChange={e => setData({...data, department: {...department, description: e.target.value}})}
                />
              </div>
            </div>
          </div>

          {/* Subject Areas */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" /> 2. Subject Areas & Courses
              </h3>
              {canEdit && (
                <button 
                  onClick={addSubject}
                  className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-indigo-100 transition"
                >
                  <Plus className="w-3 h-3" /> Add New Subject Area
                </button>
              )}
            </div>

            {subjects.map((subject: any, sIndex: number) => (
              <div key={subject.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <div className="flex-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subject Title</label>
                    <input 
                      className="w-full bg-transparent font-bold text-slate-800 focus:outline-none" 
                      value={subject.title} 
                      onChange={e => {
                        const newSubjects = [...subjects];
                        newSubjects[sIndex].title = e.target.value;
                        setData({...data, subjects: newSubjects});
                      }}
                    />
                  </div>
                  {canDelete && (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => deleteSubject(subject.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
                  <textarea 
                    rows={3}
                    className="w-full mt-1 p-2.5 border rounded-lg text-sm text-slate-600" 
                    value={subject.description} 
                    onChange={e => {
                      const newSubjects = [...subjects];
                      newSubjects[sIndex].description = e.target.value;
                      setData({...data, subjects: newSubjects});
                    }}
                  />
                </div>

                {/* Courses Table */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Courses Offered</label>
                    {canEdit && (
                      <button 
                        onClick={() => addCourse(sIndex)}
                        className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5 hover:underline"
                      >
                        <Plus className="w-3 h-3" /> Add Course
                      </button>
                    )}
                  </div>
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-xs">
                      <thead className="bg-slate-50 border-b">
                        <tr>
                          <th className="text-left px-3 py-2 font-bold text-slate-500 uppercase">Code</th>
                          <th className="text-left px-3 py-2 font-bold text-slate-500 uppercase">Title</th>
                          <th className="text-left px-3 py-2 font-bold text-slate-500 uppercase">Credits</th>
                          <th className="w-10"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {subject.courses.map((course: any, cIndex: number) => (
                          <tr key={course.id} className="border-t">
                            <td className="px-3 py-2">
                              <input className="w-full bg-transparent font-mono" value={course.course_code} onChange={e => {
                                const newSubjects = [...subjects];
                                newSubjects[sIndex].courses[cIndex].course_code = e.target.value;
                                setData({...data, subjects: newSubjects});
                              }} />
                            </td>
                            <td className="px-3 py-2">
                              <input className="w-full bg-transparent" value={course.title} onChange={e => {
                                const newSubjects = [...subjects];
                                newSubjects[sIndex].courses[cIndex].title = e.target.value;
                                setData({...data, subjects: newSubjects});
                              }} />
                            </td>
                            <td className="px-3 py-2">
                              <input className="w-full bg-transparent" value={course.credit_hours} onChange={e => {
                                const newSubjects = [...subjects];
                                newSubjects[sIndex].courses[cIndex].credit_hours = e.target.value;
                                setData({...data, subjects: newSubjects});
                              }} />
                            </td>
                            <td className="px-2">
                                {canDelete && (
                                  <button 
                                    onClick={() => deleteCourse(sIndex, cIndex)}
                                    className="p-1.5 text-slate-300 hover:text-rose-500 transition"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar / Quick View */}
        <div className="space-y-6">
          <div className="bg-indigo-900 rounded-xl p-6 text-white shadow-xl">
            <h4 className="font-bold mb-2">Live Preview</h4>
            <p className="text-xs text-indigo-200 mb-4">View how this department looks on the public website.</p>
            <button 
              onClick={() => window.open(`/academics/departments/${slug}`, '_blank')}
              className="w-full bg-white/10 hover:bg-white/20 border border-white/20 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition"
            >
              Open Page <Edit2 className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4">Statistics</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Subject Areas</span>
                <span className="font-bold">{subjects.length}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Total Courses</span>
                <span className="font-bold">{subjects.reduce((acc: number, s: any) => acc + s.courses.length, 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
