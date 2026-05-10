import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Save, Upload, User, Pencil, X } from "lucide-react";

const PERSONS = [
  { key: "founder",     label: "Founder & Trustee",    color: "indigo" },
  { key: "chairperson", label: "Chairperson Message",  color: "emerald" },
  { key: "secretary",   label: "Secretary Message",    color: "violet" },
  { key: "principal",   label: "Principal Message",    color: "amber" },
];

export default function AboutPersonsManager() {
  const [activeTab, setActiveTab] = useState("founder");
  const [form, setForm] = useState<any>({ name: "", role: "", message: "", image_url: "", person_type: "founder" });
  const [recordId, setRecordId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const canEdit = isSuperAdmin || user.role === "editor";

  useEffect(() => { fetchData(); }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE_URL}/about_persons_api.php?type=${activeTab}`);
    const data = await res.json();
    if (data && data.id) {
      setForm(data);
      setRecordId(data.id);
    } else {
      setForm({ name: "", role: "", message: "", image_url: "", person_type: activeTab });
      setRecordId(null);
    }
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: formData });
    const result = await res.json();
    return result.url;
  };

  const handleSave = async () => {
    setSaving(true);
    const method = recordId ? "PUT" : "POST";
    const payload = { ...form, person_type: activeTab, id: recordId };
    const res = await fetch(`${API_BASE_URL}/about_persons_api.php`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (result.status === "success") {
      setRecordId(result.id || recordId);
      alert("Saved successfully!");
      setIsEditing(false);
    }
    setSaving(false);
  };

  const tabColors: Record<string,string> = {
    founder: "border-indigo-600 text-indigo-600",
    chairperson: "border-emerald-600 text-emerald-600",
    secretary: "border-violet-600 text-violet-600",
    principal: "border-amber-600 text-amber-600",
  };

  const btnColors: Record<string,string> = {
    founder: "bg-indigo-600 hover:bg-indigo-700",
    chairperson: "bg-emerald-600 hover:bg-emerald-700",
    secretary: "bg-violet-600 hover:bg-violet-700",
    principal: "bg-amber-600 hover:bg-amber-700",
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Founder & Messages"
        subtitle="Manage the Founder, Chairperson, Secretary, and Principal profile and message."
      />

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-slate-200">
        {PERSONS.map(p => (
          <button key={p.key} onClick={() => setActiveTab(p.key)}
            className={`px-5 py-3 text-sm font-bold whitespace-nowrap border-b-2 transition-all -mb-px ${activeTab === p.key ? tabColors[p.key] : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
            {p.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-20 text-center text-slate-400">Loading...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
          {/* Photo Upload */}
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-100 shrink-0 flex items-center justify-center">
              {form.image_url ? (
                <img src={getFullUrl(form.image_url)} alt="" className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-slate-300" />
              )}
            </div>
            <div className="space-y-2">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Profile Photo</p>
              {isEditing && (
                <label className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-200 transition text-sm font-medium text-slate-600 w-max">
                  <Upload className="w-4 h-4" /> Upload Photo
                  <input type="file" accept="image/*" className="hidden" onChange={async e => {
                    if (e.target.files?.[0]) {
                      const url = await handleUpload(e.target.files[0]);
                      setForm({...form, image_url: url});
                    }
                  }} />
                </label>
              )}
              {form.image_url && (
                <p className="text-xs text-slate-400 truncate max-w-xs">{form.image_url}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Full Name" value={form.name} onChange={(v:string) => setForm({...form, name: v})} disabled={!isEditing} />
            <Field label="Role / Designation" value={form.role} onChange={(v:string) => setForm({...form, role: v})} disabled={!isEditing} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message / Bio</label>
            <textarea
              disabled={!isEditing}
              rows={8}
              value={form.message || ''}
              onChange={e => setForm({...form, message: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed disabled:opacity-70 disabled:cursor-not-allowed disabled:bg-slate-50"
            />
          </div>

          <div className="flex justify-end pt-4 border-t gap-3">
            {canEdit && (
              !isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-white border-2 border-slate-200 text-slate-600 px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:border-slate-300 transition-all shadow-sm"
                >
                  <Pencil className="w-5 h-5" /> Enable Editing
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="bg-slate-100 text-slate-500 px-8 py-3 rounded-xl font-bold transition-all hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className={`${btnColors[activeTab]} text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-all disabled:opacity-60`}
                  >
                    <Save className="w-5 h-5" /> {saving ? "Saving..." : "Push Updates"}
                  </button>
                </>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, disabled }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <input disabled={disabled} value={value || ''} onChange={e => onChange(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-70 disabled:cursor-not-allowed disabled:bg-slate-50" />
    </div>
  );
}
