import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Save, Eye, Target, Trophy, Upload, Image as ImageIcon } from "lucide-react";

export default function AboutManager() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canEdit = isSuperAdmin || isAdmin || isEditor;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(`${API_BASE_URL}/home_api.php`);
    const json = await res.json();
    setData(json.about);
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, {
      method: "POST",
      body: formData
    });
    const result = await res.json();
    return result.url;
  };

  const handleSave = async () => {
    const res = await fetch(`${API_BASE_URL}/home_api.php?action=about`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (result.status === "success") {
      alert("About Us content updated successfully!");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading About Manager...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="About Management" 
        subtitle="Manage your college's Vision, Mission, and Goals."
      />

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
        {/* VISION SECTION */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-indigo-600">
            <Eye className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Vision</h3>
          </div>
          <TextAreaField 
            label="Vision Content" 
            value={data?.vision_content} 
            onChange={(v:any) => setData({...data, vision_content: v})} 
          />
          <InputField 
            label="Vision Image" 
            value={data?.image_url} 
            onChange={(v:any) => setData({...data, image_url: v})} 
            onUpload={handleUpload} 
          />
        </div>

        <div className="h-px bg-slate-100" />

        {/* MISSION SECTION */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-600">
            <Target className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Mission</h3>
          </div>
          <TextAreaField 
            label="Mission Content" 
            value={data?.mission_content} 
            onChange={(v:any) => setData({...data, mission_content: v})} 
          />
          <InputField 
            label="Mission Image" 
            value={data?.image_url2} 
            onChange={(v:any) => setData({...data, image_url2: v})} 
            onUpload={handleUpload} 
          />
        </div>

        <div className="h-px bg-slate-100" />

        {/* GOALS SECTION */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-amber-600">
            <Trophy className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Goals</h3>
          </div>
          <TextAreaField 
            label="Goals Content" 
            value={data?.goals_content} 
            onChange={(v:any) => setData({...data, goals_content: v})} 
          />
          <InputField 
            label="Goals Image" 
            value={data?.image_url3} 
            onChange={(v:any) => setData({...data, image_url3: v})} 
            onUpload={handleUpload} 
          />
        </div>

        <div className="flex justify-end pt-6 border-t">
          {canEdit && (
            <button 
              onClick={handleSave} 
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-indigo-700 active:scale-95 transition-all"
            >
              <Save className="w-5 h-5" /> Save All Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, onUpload }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <div className="flex gap-2">
        {onUpload && value && (
          <div className="w-10 h-10 shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
            <img src={getFullUrl(value)} className="w-full h-full object-cover" alt="" />
          </div>
        )}
        <input value={value || ''} onChange={e => onChange(e.target.value)} className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
        {onUpload && (
          <label className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-200 transition">
            <Upload className="w-5 h-5 text-slate-600" />
            <input type="file" className="hidden" onChange={async e => {
              if (e.target.files?.[0]) {
                const url = await onUpload(e.target.files[0]);
                onChange(url);
              }
            }} />
          </label>
        )}
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <textarea rows={5} value={value} onChange={e => onChange(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  );
}
