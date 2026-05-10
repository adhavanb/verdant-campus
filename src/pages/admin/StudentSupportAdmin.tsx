import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Save, ArrowLeft, Loader2, Plus, Trash2, ShieldAlert, Heart, Link2, Users, Pencil, X } from "lucide-react";
import { API_BASE_URL } from "@/config";
import { studentsData } from "@/data/studentsData";

export default function StudentSupportAdmin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin || isAdmin;
  const [activeTab, setActiveTab] = useState<"anti-ragging" | "ward" | "links">("anti-ragging");

  useEffect(() => {
    if (location.pathname.includes("ward-counseling")) setActiveTab("ward");
    else if (location.pathname.includes("study-link")) setActiveTab("links");
    else setActiveTab("anti-ragging");
  }, [location.pathname]);

  const [records, setRecords] = useState({
    antiRagging: studentsData.antiRagging,
    wardCounseling: studentsData.wardCounseling,
    studyLink: studentsData.studyLink
  });

  useEffect(() => {
    fetch(`${API_BASE_URL}/student_api.php?page=support_records&t=${Date.now()}`)
      .then(r => r.json())
      .then(res => {
        if (res.status && res.data && res.data.content) {
          try {
            const parsed = JSON.parse(res.data.content);
            if (parsed.antiRagging) setRecords(parsed);
          } catch { }
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`${API_BASE_URL}/student_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: "support_records",
          title: "Student Support Records",
          content: JSON.stringify(records)
        })
      });
      alert("Support details updated successfully!");
      setIsEditing(false);
    } catch (err) {
      alert("Failed to save changes.");
    }
    setSaving(false);
  };

  const updateNestedRecord = (section: keyof typeof records, field: string, val: any) => {
    setRecords({ ...records, [section]: { ...records[section], [field]: val } });
  };

  const updateCommittee = (field: string, val: any) => {
    setRecords({
      ...records,
      antiRagging: {
        ...records.antiRagging,
        committee: { ...records.antiRagging.committee, [field]: val }
      }
    });
  };

  // Measures array handlers
  const addMeasure = () => {
    updateNestedRecord("antiRagging", "measures", [...records.antiRagging.measures, "New preventive measure..."]);
  };
  const updateMeasure = (idx: number, val: string) => {
    const newMeasures = [...records.antiRagging.measures];
    newMeasures[idx] = val;
    updateNestedRecord("antiRagging", "measures", newMeasures);
  };
  const removeMeasure = (idx: number) => {
    const newMeasures = [...records.antiRagging.measures];
    newMeasures.splice(idx, 1);
    updateNestedRecord("antiRagging", "measures", newMeasures);
  };

  // String Array handlers for Committee (Members, External)
  const handleStringArray = (field: "members" | "externalMembers", val: string) => {
    // We split by comma to store as array, but edit as a comma-separated string
    updateCommittee(field, val.split(",").map(s => s.trim()).filter(s => s !== ""));
  };

  // Links Array handlers
  const addLink = () => {
    updateNestedRecord("studyLink", "links", [...records.studyLink.links, { title: "New Resource", url: "https://" }]);
  };
  const updateLink = (idx: number, field: string, val: string) => {
    const newLinks = [...records.studyLink.links];
    newLinks[idx] = { ...newLinks[idx], [field]: val };
    updateNestedRecord("studyLink", "links", newLinks);
  };
  const removeLink = (idx: number) => {
    const newLinks = [...records.studyLink.links];
    newLinks.splice(idx, 1);
    updateNestedRecord("studyLink", "links", newLinks);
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
            <h1 className="text-xl font-black text-agri-deep tracking-tight">Student Support CMS</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Anti-Ragging • Counseling • Links</p>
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

      <div className="flex gap-4 p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
        <TabButton active={activeTab === 'anti-ragging'} onClick={() => setActiveTab('anti-ragging')} icon={<ShieldAlert className="w-5 h-5"/>} label="Anti-Ragging" />
        <TabButton active={activeTab === 'ward'} onClick={() => setActiveTab('ward')} icon={<Heart className="w-5 h-5"/>} label="Ward Counseling" />
        <TabButton active={activeTab === 'links'} onClick={() => setActiveTab('links')} icon={<Link2 className="w-5 h-5"/>} label="Study Links" />
      </div>

      {/* ANTI-RAGGING TAB */}
      {activeTab === 'anti-ragging' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-white p-8 rounded-3xl border border-red-100 shadow-xl shadow-red-200/20">
            <h2 className="text-lg font-bold text-red-900 mb-4">Anti-Ragging Overview</h2>
            <textarea 
              rows={4}
              disabled={!isEditing}
              className="w-full bg-red-50 text-red-900 font-medium leading-relaxed p-6 rounded-2xl outline-none resize-none focus:bg-white focus:ring-2 focus:ring-red-200 transition-all mb-8 disabled:opacity-70 disabled:cursor-not-allowed"
              value={records.antiRagging.intro}
              onChange={e => updateNestedRecord("antiRagging", "intro", e.target.value)}
            />
            
            <h3 className="text-md font-bold text-red-900 mb-4 border-t border-red-100 pt-6">Preventive Measures</h3>
            <div className="space-y-3 mb-6">
              {records.antiRagging.measures.map((m, idx) => (
                <div key={idx} className="flex gap-3">
                  <input disabled={!isEditing} className="flex-1 px-4 py-3 rounded-xl border border-red-100 bg-white outline-none focus:ring-2 focus:ring-red-200 text-sm text-slate-700 disabled:bg-slate-50 disabled:cursor-not-allowed" value={m} onChange={e => updateMeasure(idx, e.target.value)} />
                  {canDelete && isEditing && (
                    <button onClick={() => removeMeasure(idx)} className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-4 h-4"/></button>
                  )}
                </div>
              ))}
            </div>
            {isEditing && (
              <button onClick={addMeasure} className="w-full py-4 border-2 border-dashed border-red-200 rounded-xl text-red-500 hover:bg-red-50 font-bold flex justify-center items-center gap-2"><Plus className="w-5 h-5" /> Add Measure</button>
            )}
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30">
            <h3 className="text-lg font-bold text-agri-deep mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-agri-leaf" /> Committee Composition
            </h3>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Chairman</label>
                <input disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none font-bold disabled:cursor-not-allowed disabled:opacity-70" value={records.antiRagging.committee.chairman} onChange={e => updateCommittee("chairman", e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Vice Chair</label>
                <input disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none font-bold disabled:cursor-not-allowed disabled:opacity-70" value={records.antiRagging.committee.viceChairman} onChange={e => updateCommittee("viceChairman", e.target.value)} />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Members (Comma separated)</label>
                <textarea disabled={!isEditing} rows={2} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-sm resize-none disabled:cursor-not-allowed disabled:opacity-70" value={records.antiRagging.committee.members.join(", ")} onChange={e => handleStringArray("members", e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">External Members (Comma separated)</label>
                <textarea disabled={!isEditing} rows={2} className="w-full px-4 py-3 rounded-xl border bg-slate-50 outline-none text-sm resize-none disabled:cursor-not-allowed disabled:opacity-70" value={records.antiRagging.committee.externalMembers.join(", ")} onChange={e => handleStringArray("externalMembers", e.target.value)} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WARD COUNSELING TAB */}
      {activeTab === 'ward' && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-white p-8 rounded-3xl border border-blue-100 shadow-xl shadow-blue-200/20 max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Heart className="w-6 h-6 text-blue-500" /> Ward Counseling Overview
            </h2>
            <textarea 
              rows={8}
              disabled={!isEditing}
              className="w-full bg-blue-50/50 text-slate-700 font-medium leading-relaxed p-6 rounded-2xl outline-none resize-none focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              value={records.wardCounseling.overview}
              onChange={e => updateNestedRecord("wardCounseling", "overview", e.target.value)}
            />
          </div>
        </div>
      )}

      {/* STUDY LINKS TAB */}
      {activeTab === 'links' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 max-w-3xl mx-auto">
          <div className="space-y-4">
            {records.studyLink.links.map((link, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-md flex gap-4 items-center">
                <div className="flex-1 space-y-2">
                  <input disabled={!isEditing} className="w-full px-4 py-2 rounded-xl bg-slate-50 outline-none font-bold text-agri-deep focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="Link Title" value={link.title} onChange={e => updateLink(idx, "title", e.target.value)} />
                  <input disabled={!isEditing} className="w-full px-4 py-2 rounded-xl bg-slate-50 outline-none text-sm text-slate-500 focus:ring-2 focus:ring-agri-soft disabled:cursor-not-allowed disabled:opacity-70" placeholder="URL" value={link.url} onChange={e => updateLink(idx, "url", e.target.value)} />
                </div>
                {canDelete && isEditing && (
                  <button onClick={() => removeLink(idx)} className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shrink-0"><Trash2 className="w-5 h-5"/></button>
                )}
              </div>
            ))}
            {isEditing && (
              <button onClick={addLink} className="w-full py-8 border-2 border-dashed rounded-2xl text-slate-400 hover:text-agri-primary hover:border-agri-primary font-bold flex justify-center items-center gap-2"><Plus className="w-5 h-5" /> Add Study Link</button>
            )}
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
