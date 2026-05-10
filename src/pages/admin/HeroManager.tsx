import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Save, Edit2, X, Upload, Layout } from "lucide-react";

export default function HeroManager() {
  const [sections, setSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canEdit = isSuperAdmin || isAdmin || isEditor;

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/hero_api.php`);
      const data = await res.json();
      setSections(Array.isArray(data) ? data : []);
    } catch { setSections([]); }
    setLoading(false);
  };

  const handleSave = async (form: any) => {
    await fetch(`${API_BASE_URL}/hero_api.php`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setEditingItem(null);
    fetchData();
  };

  const handleUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: fd });
    const result = await res.json();
    return result.url;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hero Banner Management"
        subtitle="Update the titles, subtitles, and images for all page banners."
      />

      {loading ? (
        <div className="p-20 text-center text-slate-400">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group">
              <div className="aspect-[16/7] relative overflow-hidden bg-slate-100">
                <img src={getFullUrl(item.image_url)} alt={item.page_name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {canEdit && (
                    <button onClick={() => setEditingItem(item)}
                      className="bg-white text-slate-900 px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
                      <Edit2 className="w-4 h-4" /> Edit Banner
                    </button>
                  )}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{item.page_slug}</span>
                  <Layout className="w-4 h-4 text-slate-300" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{item.page_name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingItem && (
        <HeroModal
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleSave}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
}

function HeroModal({ item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState({ ...item });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
          <div>
            <h2 className="font-bold">Edit Banner: {item.page_name}</h2>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">Slug: {item.page_slug}</p>
          </div>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Eyebrow (Small text above title)</label>
            <input value={form.eyebrow || ''} onChange={e => setForm({...form, eyebrow: e.target.value})}
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Main Title</label>
            <textarea rows={2} value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})}
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subtitle / Description</label>
            <textarea rows={3} value={form.subtitle || ''} onChange={e => setForm({...form, subtitle: e.target.value})}
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">Banner Image</label>
            <div className="flex gap-4 items-center">
              <div className="w-24 aspect-[16/7] rounded-lg overflow-hidden border border-slate-200 shrink-0">
                <img src={getFullUrl(form.image_url)} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <input value={form.image_url || ''} onChange={e => setForm({...form, image_url: e.target.value})} placeholder="Image URL"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs outline-none" />
                <label className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition text-xs font-bold">
                  <Upload className="w-3 h-3" /> Upload New Image
                  <input type="file" accept="image/*" className="hidden" onChange={async e => {
                    if (e.target.files?.[0]) {
                      const url = await onUpload(e.target.files[0]);
                      setForm({...form, image_url: url});
                    }
                  }} />
                </label>
              </div>
            </div>
          </div>

          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> Save Banner Changes
          </button>
        </div>
      </div>
    </div>
  );
}
