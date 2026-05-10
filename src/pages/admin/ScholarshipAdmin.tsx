import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save, ArrowLeft, Loader2, Plus, Trash2, Landmark, Heart, UserCheck, Pencil, X } from "lucide-react";
import { API_BASE_URL } from "@/config";
import { studentsData } from "@/data/studentsData";

export default function ScholarshipAdmin() {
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
  const [activeTab, setActiveTab] = useState<"govt" | "private" | "officer">("govt");

  const [overview, setOverview] = useState("");
  const [records, setRecords] = useState({
    nodalOfficer: studentsData.scholarship.nodalOfficer,
    government: studentsData.scholarship.government,
    private: studentsData.scholarship.private
  });

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE_URL}/student_api.php?page=scholarship&t=${Date.now()}`).then(r => r.json()),
      fetch(`${API_BASE_URL}/student_api.php?page=scholarship_records&t=${Date.now()}`).then(r => r.json())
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
          if (parsed.government) setRecords(parsed);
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
          page_key: "scholarship",
          title: "Scholarships",
          content: JSON.stringify([{ title: "Scholarship Overview", body: overview }])
        })
      });
      
      // Save Records
      await fetch(`${API_BASE_URL}/student_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: "scholarship_records",
          title: "Scholarship Records",
          content: JSON.stringify(records)
        })
      });
      alert("Scholarship records updated successfully!");
      setIsEditing(false);
    } catch (err) {
      alert("Failed to save changes.");
    }
    setSaving(false);
  };

  const updateOfficer = (field: string, val: string) => {
    setRecords({ ...records, nodalOfficer: { ...records.nodalOfficer, [field]: val } });
  };

  const updateArrayItem = (list: "government" | "private", idx: number, field: string, val: string) => {
    const newRecords = { ...records };
    (newRecords[list][idx] as any)[field] = val;
    setRecords(newRecords);
  };

  const addArrayItem = (list: "government" | "private") => {
    setRecords({ ...records, [list]: [...records[list], { name: "New Scholarship", amount: "Amount", fundedBy: "Funder", eligibility: "Eligibility" }] });
  };

  const removeArrayItem = (list: "government" | "private", idx: number) => {
    const newRecords = { ...records };
    newRecords[list].splice(idx, 1);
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
            <h1 className="text-xl font-black text-agri-deep tracking-tight">Scholarships Manager</h1>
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
        <h2 className="text-lg font-bold text-agri-deep mb-4">Scholarships Overview</h2>
        <textarea 
          disabled={!isEditing}
          rows={4}
          className="w-full bg-slate-50 text-slate-600 font-medium leading-relaxed p-6 rounded-2xl outline-none resize-none focus:bg-white focus:ring-2 focus:ring-agri-soft transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          placeholder="Main introductory paragraph..."
          value={overview}
          onChange={e => setOverview(e.target.value)}
        />
      </div>

      <div className="flex gap-4 p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
        <TabButton active={activeTab === 'govt'} onClick={() => setActiveTab('govt')} icon={<Landmark className="w-5 h-5"/>} label="Govt Scholarships" />
        <TabButton active={activeTab === 'private'} onClick={() => setActiveTab('private')} icon={<Heart className="w-5 h-5"/>} label="Private Scholarships" />
        <TabButton active={activeTab === 'officer'} onClick={() => setActiveTab('officer')} icon={<UserCheck className="w-5 h-5"/>} label="Nodal Officer" />
      </div>

      {/* GOVT SCHOLARSHIPS TAB */}
      {activeTab === 'govt' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          {records.government.map((s, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30">
              <div className="flex gap-3 mb-4">
                <input disabled={!isEditing} className="flex-[2] text-xl font-bold text-agri-deep bg-slate-50 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-agri-soft disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Scholarship Name" value={s.name} onChange={e => updateArrayItem("government", idx, "name", e.target.value)} />
                <input disabled={!isEditing} className="flex-1 font-bold text-agri-primary bg-agri-soft/20 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-agri-soft disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Amount" value={s.amount} onChange={e => updateArrayItem("government", idx, "amount", e.target.value)} />
              </div>
              <div className="space-y-3">
                <input disabled={!isEditing} className="w-full px-4 py-2 rounded-xl border bg-slate-50 outline-none text-sm font-bold text-slate-500 uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Funded By" value={s.fundedBy} onChange={e => updateArrayItem("government", idx, "fundedBy", e.target.value)} />
                <textarea disabled={!isEditing} rows={2} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-sm text-slate-600 resize-none disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Eligibility Criteria..." value={s.eligibility} onChange={e => updateArrayItem("government", idx, "eligibility", e.target.value)} />
              </div>
              {canDelete && isEditing && (
                <div className="mt-4 flex justify-end">
                  <button onClick={() => removeArrayItem("government", idx)} className="text-sm font-bold text-red-500 flex items-center gap-2 hover:bg-red-50 px-4 py-2 rounded-xl transition-all"><Trash2 className="w-4 h-4"/> Remove Scholarship</button>
                </div>
              )}
            </div>
          ))}
          {isEditing && (
            <button onClick={() => addArrayItem("government")} className="w-full py-8 border-2 border-dashed rounded-3xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2"><Plus className="w-5 h-5" /> Add Govt Scholarship</button>
          )}
        </div>
      )}

      {/* PRIVATE SCHOLARSHIPS TAB */}
      {activeTab === 'private' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          {records.private.map((s, idx) => (
            <div key={idx} className="bg-yellow-50/50 p-6 rounded-3xl border border-yellow-100 shadow-xl shadow-yellow-200/20">
              <div className="flex gap-3 mb-4">
                <input disabled={!isEditing} className="flex-[2] text-xl font-bold text-agri-deep bg-white px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-yellow-400 disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Scholarship Name" value={s.name} onChange={e => updateArrayItem("private", idx, "name", e.target.value)} />
                <input disabled={!isEditing} className="flex-1 font-bold text-yellow-700 bg-yellow-100 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-yellow-400 disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Amount" value={s.amount} onChange={e => updateArrayItem("private", idx, "amount", e.target.value)} />
              </div>
              <div className="space-y-3">
                <input disabled={!isEditing} className="w-full px-4 py-2 rounded-xl border-yellow-200 bg-white outline-none text-sm font-bold text-yellow-600 uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Funded By" value={s.fundedBy} onChange={e => updateArrayItem("private", idx, "fundedBy", e.target.value)} />
                <textarea disabled={!isEditing} rows={2} className="w-full px-4 py-3 rounded-xl border-yellow-200 bg-white outline-none text-sm text-slate-600 resize-none disabled:opacity-70 disabled:cursor-not-allowed" placeholder="Eligibility Criteria..." value={s.eligibility} onChange={e => updateArrayItem("private", idx, "eligibility", e.target.value)} />
              </div>
              {canDelete && isEditing && (
                <div className="mt-4 flex justify-end">
                  <button onClick={() => removeArrayItem("private", idx)} className="text-sm font-bold text-red-500 flex items-center gap-2 hover:bg-red-50 px-4 py-2 rounded-xl transition-all"><Trash2 className="w-4 h-4"/> Remove Scholarship</button>
                </div>
              )}
            </div>
          ))}
          {isEditing && (
            <button onClick={() => addArrayItem("private")} className="w-full py-8 border-2 border-dashed border-yellow-300 rounded-3xl text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 font-bold flex justify-center items-center gap-2 transition-all"><Plus className="w-5 h-5" /> Add Private Scholarship</button>
          )}
        </div>
      )}

      {/* NODAL OFFICER TAB */}
      {activeTab === 'officer' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 max-w-2xl mx-auto">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 space-y-6">
            <h3 className="font-heading text-xl font-bold text-agri-deep mb-6 flex items-center gap-2">
              <UserCheck className="w-6 h-6 text-agri-leaf" /> Institute Nodal Officer Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Name</label>
                <input disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-agri-deep font-bold text-lg disabled:cursor-not-allowed disabled:opacity-70" value={records.nodalOfficer.name} onChange={e => updateOfficer("name", e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Qualifications</label>
                <input disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-slate-600 disabled:cursor-not-allowed disabled:opacity-70" value={records.nodalOfficer.qualifications} onChange={e => updateOfficer("qualifications", e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Designation</label>
                <input disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-slate-600 font-bold disabled:cursor-not-allowed disabled:opacity-70" value={records.nodalOfficer.designation} onChange={e => updateOfficer("designation", e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Department</label>
                <input disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-slate-600 disabled:cursor-not-allowed disabled:opacity-70" value={records.nodalOfficer.department} onChange={e => updateOfficer("department", e.target.value)} />
              </div>
            </div>
          </div>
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
