import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save, ArrowLeft, Loader2, Plus, Trash2, GraduationCap, TrendingUp, Mic2, Pencil, X } from "lucide-react";
import { API_BASE_URL } from "@/config";
import { studentsData } from "@/data/studentsData";

export default function PlacementAdmin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin || isAdmin;
  const [activeTab, setActiveTab] = useState<"pg" | "jobs" | "lectures">("pg");

  const [overview, setOverview] = useState("");
  const [records, setRecords] = useState({
    pgEducation: studentsData.placement.pgEducation,
    jobProfiles: studentsData.placement.jobProfiles,
    lectures: studentsData.placement.lectures
  });

  useEffect(() => {
    // Fetch both Overview and Records
    Promise.all([
      fetch(`${API_BASE_URL}/student_api.php?page=placement&t=${Date.now()}`).then(r => r.json()),
      fetch(`${API_BASE_URL}/student_api.php?page=placement_records&t=${Date.now()}`).then(r => r.json())
    ]).then(([overviewRes, recordsRes]) => {
      if (overviewRes.status && overviewRes.data && overviewRes.data.content) {
        try {
          const parsed = JSON.parse(overviewRes.data.content);
          setOverview(parsed[0]?.body || "");
        } catch { }
      }
      
      if (recordsRes.status && recordsRes.data && recordsRes.data.content) {
        try {
          const parsed = JSON.parse(recordsRes.data.content);
          if (parsed.pgEducation) setRecords(parsed);
        } catch { }
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Save Overview
      await fetch(`${API_BASE_URL}/student_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: "placement",
          title: "Placement Cell",
          content: JSON.stringify([{ title: "Placement Overview", body: overview }])
        })
      });
      
      // Save Records
      await fetch(`${API_BASE_URL}/student_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: "placement_records",
          title: "Placement Records",
          content: JSON.stringify(records)
        })
      });
      alert("Placement details updated successfully!");
      setIsEditing(false);
    } catch (err) {
      alert("Failed to save changes.");
    }
    setSaving(false);
  };

  // --- CRUD HELPERS ---
  const addBatch = (key: "pgEducation" | "jobProfiles") => {
    setRecords({ ...records, [key]: [...records[key], { batch: "New Batch", students: [] }] });
  };
  const removeBatch = (key: "pgEducation" | "jobProfiles", bIdx: number) => {
    const newRecords = { ...records };
    newRecords[key].splice(bIdx, 1);
    setRecords(newRecords);
  };
  const updateBatchTitle = (key: "pgEducation" | "jobProfiles", bIdx: number, val: string) => {
    const newRecords = { ...records };
    newRecords[key][bIdx].batch = val;
    setRecords(newRecords);
  };
  const addStudent = (key: "pgEducation" | "jobProfiles", bIdx: number) => {
    const newRecords = { ...records };
    const newStudent = key === "pgEducation" ? { name: "New Student", degree: "M.Sc", uni: "University Name" } : { name: "New Alumni", nature: "Job Title" };
    newRecords[key][bIdx].students.push(newStudent as any);
    setRecords(newRecords);
  };
  const updateStudent = (key: "pgEducation" | "jobProfiles", bIdx: number, sIdx: number, field: string, val: string) => {
    const newRecords = { ...records };
    (newRecords[key][bIdx].students[sIdx] as any)[field] = val;
    setRecords(newRecords);
  };
  const removeStudent = (key: "pgEducation" | "jobProfiles", bIdx: number, sIdx: number) => {
    const newRecords = { ...records };
    newRecords[key][bIdx].students.splice(sIdx, 1);
    setRecords(newRecords);
  };

  const addLecture = () => {
    setRecords({ ...records, lectures: [...records.lectures, { person: "New Speaker", purpose: "Topic", year: "Batch Year" }] });
  };
  const updateLecture = (idx: number, field: string, val: string) => {
    const newRecords = { ...records };
    (newRecords.lectures[idx] as any)[field] = val;
    setRecords(newRecords);
  };
  const removeLecture = (idx: number) => {
    const newRecords = { ...records };
    newRecords.lectures.splice(idx, 1);
    setRecords(newRecords);
  };

  if (loading) return <div className="p-24 text-center"><Loader2 className="w-12 h-12 animate-spin text-agri-primary mx-auto" /></div>;

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-32">
      <div className="flex items-center justify-between sticky top-16 z-20 bg-slate-50/80 backdrop-blur-md py-4 -mx-4 px-4 rounded-b-3xl border-b border-slate-200/50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-full transition-all border border-transparent hover:border-slate-200">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-xl font-black text-agri-deep tracking-tight">Placement Records Manager</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Advanced CMS</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {canEdit && (
            !isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="bg-white border-2 border-slate-200 text-slate-600 px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider flex items-center gap-2 hover:border-agri-primary hover:text-agri-primary transition-all shadow-sm"
              >
                <Pencil className="w-4 h-4" /> Enable Editing
              </button>
            ) : (
              <>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="bg-slate-100 text-slate-500 px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-agri-primary text-white px-8 py-2.5 rounded-xl font-black text-sm uppercase tracking-wider flex items-center gap-2 hover:bg-agri-deep transition-all shadow-xl"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Push Updates
                </button>
              </>
            )
          )}
        </div>
      </div>

      {/* OVERVIEW SECTION */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/30">
        <h2 className="text-lg font-bold text-agri-deep mb-4">Placement Cell Overview</h2>
        <textarea 
          disabled={!isEditing}
          rows={4}
          className="w-full bg-slate-50 text-slate-600 font-medium leading-relaxed p-6 rounded-2xl outline-none resize-none focus:bg-white focus:ring-2 focus:ring-agri-soft transition-all disabled:cursor-not-allowed disabled:opacity-70"
          placeholder="Main introductory paragraph..."
          value={overview}
          onChange={e => setOverview(e.target.value)}
        />
      </div>

      <div className="flex gap-4 p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
        <TabButton active={activeTab === 'pg'} onClick={() => setActiveTab('pg')} icon={<GraduationCap className="w-5 h-5"/>} label="PG Education" />
        <TabButton active={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} icon={<TrendingUp className="w-5 h-5"/>} label="Job Profiles" />
        <TabButton active={activeTab === 'lectures'} onClick={() => setActiveTab('lectures')} icon={<Mic2 className="w-5 h-5"/>} label="Lectures" />
      </div>

      {/* PG EDUCATION TAB */}
      {activeTab === 'pg' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
          {records.pgEducation.map((batch, bIdx) => (
            <div key={bIdx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30">
              <div className="flex items-center gap-4 mb-6">
                <input disabled={!isEditing} className="px-4 py-2 rounded-xl border bg-white outline-none font-bold text-agri-green focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="e.g. 2015-16" value={batch.batch} onChange={e => updateBatchTitle("pgEducation", bIdx, e.target.value)} />
                <span className="text-sm font-bold text-slate-400">Batch</span>
                {canDelete && isEditing && (
                  <button onClick={() => removeBatch("pgEducation", bIdx)} className="ml-auto text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all flex items-center gap-2"><Trash2 className="w-3 h-3"/> Remove Batch</button>
                )}
              </div>
              
              <div className="space-y-3">
                {batch.students.map((student: any, sIdx: number) => (
                  <div key={sIdx} className="flex gap-3 items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xs font-bold shrink-0">{sIdx+1}</div>
                    <input disabled={!isEditing} className="flex-1 px-3 py-2 rounded-lg bg-slate-50 outline-none text-sm font-bold focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Student Name" value={student.name} onChange={e => updateStudent("pgEducation", bIdx, sIdx, "name", e.target.value)} />
                    <input disabled={!isEditing} className="flex-1 px-3 py-2 rounded-lg bg-slate-50 outline-none text-xs focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Degree" value={student.degree} onChange={e => updateStudent("pgEducation", bIdx, sIdx, "degree", e.target.value)} />
                    <input disabled={!isEditing} className="flex-[1.5] px-3 py-2 rounded-lg bg-slate-50 outline-none text-xs focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="University" value={student.uni} onChange={e => updateStudent("pgEducation", bIdx, sIdx, "uni", e.target.value)} />
                    {isSuperAdmin && isEditing && (
                      <button onClick={() => removeStudent("pgEducation", bIdx, sIdx)} className="w-8 h-8 flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-all shrink-0"><X className="w-4 h-4"/></button>
                    )}
                  </div>
                ))}
              </div>
              {isEditing && (
                <button onClick={() => addStudent("pgEducation", bIdx)} className="mt-4 w-full py-3 border-2 border-dashed rounded-xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2 text-sm"><Plus className="w-4 h-4" /> Add Student</button>
              )}
            </div>
          ))}
          {isEditing && (
            <button onClick={() => addBatch("pgEducation")} className="w-full py-8 border-2 border-dashed rounded-3xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2"><Plus className="w-5 h-5" /> Add New PG Batch</button>
          )}
        </div>
      )}

      {/* JOB PROFILES TAB */}
      {activeTab === 'jobs' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
          {records.jobProfiles.map((batch, bIdx) => (
            <div key={bIdx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30">
              <div className="flex items-center gap-4 mb-6">
                <input disabled={!isEditing} className="px-4 py-2 rounded-xl border bg-white outline-none font-bold text-agri-green focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="e.g. 2015-16" value={batch.batch} onChange={e => updateBatchTitle("jobProfiles", bIdx, e.target.value)} />
                <span className="text-sm font-bold text-slate-400">Batch</span>
                {canDelete && isEditing && (
                  <button onClick={() => removeBatch("jobProfiles", bIdx)} className="ml-auto text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all flex items-center gap-2"><Trash2 className="w-3 h-3"/> Remove Batch</button>
                )}
              </div>
              
              <div className="space-y-3">
                {batch.students.map((student: any, sIdx: number) => (
                  <div key={sIdx} className="flex gap-3 items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xs font-bold shrink-0">{sIdx+1}</div>
                    <input disabled={!isEditing} className="flex-1 px-3 py-2 rounded-lg bg-slate-50 outline-none text-sm font-bold focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Student Name" value={student.name} onChange={e => updateStudent("jobProfiles", bIdx, sIdx, "name", e.target.value)} />
                    <input disabled={!isEditing} className="flex-[2] px-3 py-2 rounded-lg bg-slate-50 outline-none text-xs focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Job Title & Company" value={student.nature} onChange={e => updateStudent("jobProfiles", bIdx, sIdx, "nature", e.target.value)} />
                    {isSuperAdmin && isEditing && (
                      <button onClick={() => removeStudent("jobProfiles", bIdx, sIdx)} className="w-8 h-8 flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-all shrink-0"><X className="w-4 h-4"/></button>
                    )}
                  </div>
                ))}
              </div>
              {isEditing && (
                <button onClick={() => addStudent("jobProfiles", bIdx)} className="mt-4 w-full py-3 border-2 border-dashed rounded-xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2 text-sm"><Plus className="w-4 h-4" /> Add Profile</button>
              )}
            </div>
          ))}
          {isEditing && (
            <button onClick={() => addBatch("jobProfiles")} className="w-full py-8 border-2 border-dashed rounded-3xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2"><Plus className="w-5 h-5" /> Add New Job Batch</button>
          )}
        </div>
      )}

      {/* LECTURES TAB */}
      {activeTab === 'lectures' && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
          {records.lectures.map((lec: any, idx: number) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30">
              <div className="flex gap-3 mb-4">
                <input disabled={!isEditing} className="flex-[2] text-xl font-bold text-agri-deep bg-slate-50 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Speaker Name" value={lec.person} onChange={e => updateLecture(idx, "person", e.target.value)} />
                <input disabled={!isEditing} className="flex-1 font-bold text-slate-500 bg-slate-50 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Year (e.g. 2017)" value={lec.year} onChange={e => updateLecture(idx, "year", e.target.value)} />
              </div>
              <textarea disabled={!isEditing} rows={2} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-sm text-slate-600 resize-none focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Purpose of Lecture..." value={lec.purpose} onChange={e => updateLecture(idx, "purpose", e.target.value)} />
              {canDelete && isEditing && (
                <div className="mt-4 flex justify-end">
                  <button onClick={() => removeLecture(idx)} className="text-sm font-bold text-red-500 flex items-center gap-2 hover:bg-red-50 px-4 py-2 rounded-xl transition-all"><Trash2 className="w-4 h-4"/> Remove Lecture</button>
                </div>
              )}
            </div>
          ))}
          {isEditing && (
            <button onClick={addLecture} className="w-full py-8 border-2 border-dashed rounded-3xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2"><Plus className="w-5 h-5" /> Add New Lecture</button>
          )}
        </div>
      )}
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${
        active ? "bg-agri-primary text-white shadow-md" : "text-slate-500 hover:bg-slate-50"
      }`}
    >
      {icon} {label}
    </button>
  );
}
