import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Save, Upload, User, Pencil, X, Crop as CropIcon } from "lucide-react";
import ImageCropModal from "@/components/admin/ImageCropModal";

const PERSONS = [
  { key: "founder",     label: "Founder & Trustee",    color: "indigo" },
  { key: "chairperson", label: "Chairperson Message",  color: "emerald" },
  { key: "secretary",   label: "Secretary Message",    color: "violet" },
  { key: "principal",   label: "Principal Message",    color: "amber" },
];

export default function AboutPersonsManager() {
  const [activeTab, setActiveTab] = useState("founder");
  const [form, setForm] = useState<any>({ name: "", role: "", heading: "", quote: "", official_label: "", message: "", full_message: "", image_url: "", person_type: "founder" });
  const [recordId, setRecordId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showCrop, setShowCrop] = useState(false);
  const [tempImage, setTempImage] = useState<string>("");
  const [cropAspect, setCropAspect] = useState(4/5);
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
      setForm({ name: "", role: "", heading: "", quote: "", official_label: "", message: "", full_message: "", image_url: "", person_type: activeTab });
      setRecordId(null);
    }
    setLoading(false);
  };

  const handleUpload = async (blob: Blob) => {
    const formData = new FormData();
    formData.append("file", blob, "profile.jpg");
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: formData });
    const result = await res.json();
    return result.url;
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setTempImage(reader.result as string);
        setShowCrop(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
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
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Save failed:", error);
      alert("An unexpected error occurred while saving.");
    } finally {
      setSaving(false);
    }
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
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-200 transition text-sm font-medium text-slate-600 w-max">
                    <Upload className="w-4 h-4" /> Upload Photo
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                  </label>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setCropAspect(4/5)}
                      className={`text-[10px] px-2 py-1 rounded border ${cropAspect === 4/5 ? 'bg-agri-primary text-white border-agri-primary' : 'bg-white text-slate-500 border-slate-200'}`}
                    >
                      Portrait (4:5)
                    </button>
                    <button 
                      onClick={() => setCropAspect(1/1)}
                      className={`text-[10px] px-2 py-1 rounded border ${cropAspect === 1/1 ? 'bg-agri-primary text-white border-agri-primary' : 'bg-white text-slate-500 border-slate-200'}`}
                    >
                      Square (1:1)
                    </button>
                  </div>
                </div>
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

          <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h4 className="text-sm font-bold text-slate-700">Learn More Page Specifics</h4>
            <div className="space-y-4">
              <Field label="Page Heading (Big Title)" value={form.heading} onChange={(v:string) => setForm({...form, heading: v})} disabled={!isEditing} placeholder="e.g. Nurturing Excellence In Agricultural Science" />
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Highlight Quote (Green Box)</label>
                <textarea
                  disabled={!isEditing}
                  rows={2}
                  value={form.quote || ''}
                  onChange={e => setForm({...form, quote: e.target.value})}
                  className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none disabled:opacity-70 disabled:cursor-not-allowed disabled:bg-slate-50"
                  placeholder="e.g. Empowering the next generation of agricultural leaders..."
                />
              </div>
              <Field label="Footer Label (e.g. Official Statement)" value={form.official_label} onChange={(v:string) => setForm({...form, official_label: v})} disabled={!isEditing} placeholder="Default: Official Statement" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">About Page Message (Short)</label>
            <textarea
              disabled={!isEditing}
              rows={4}
              value={form.message || ''}
              onChange={e => setForm({...form, message: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed disabled:opacity-70 disabled:cursor-not-allowed disabled:bg-slate-50"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Learn More Page Content (Full)</label>
            <textarea
              disabled={!isEditing}
              rows={10}
              value={form.full_message || ''}
              onChange={e => setForm({...form, full_message: e.target.value})}
              className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none leading-relaxed disabled:opacity-70 disabled:cursor-not-allowed disabled:bg-slate-50"
              placeholder="Enter the full content for the 'Learn More' page..."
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

      {/* Image Crop Modal */}
      <ImageCropModal
        isOpen={showCrop}
        onClose={() => setShowCrop(false)}
        imageSrc={tempImage}
        aspectRatio={cropAspect}
        onCropComplete={async (blob) => {
          const url = await handleUpload(blob);
          setForm({ ...form, image_url: url });
          setShowCrop(false);
        }}
      />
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
