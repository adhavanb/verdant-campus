import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Edit2, Trash2, Save, X, Upload, MoveUp, MoveDown, Image as ImageIcon } from "lucide-react";

export default function HomeSliderManager() {
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canAdd = isSuperAdmin || isAdmin;
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin;

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/home_slider_api.php`);
      const data = await res.json();
      setSlides(Array.isArray(data) ? data : []);
    } catch { setSlides([]); }
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: fd });
    const result = await res.json();
    return result.url;
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this slide?")) return;
    await fetch(`${API_BASE_URL}/home_slider_api.php?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  const handleSave = async (form: any) => {
    const method = editingItem ? "PUT" : "POST";
    const payload = editingItem ? { ...form, id: editingItem.id } : form;
    await fetch(`${API_BASE_URL}/home_slider_api.php`, {
      method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    });
    setIsModalOpen(false);
    setEditingItem(null);
    fetchData();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Home Slider Management"
        subtitle="Manage the large banner slides on the homepage."
        actions={canAdd && (
          <button onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> Add Slide
          </button>
        )}
      />

      {loading ? (
        <div className="p-20 text-center text-slate-400">Loading...</div>
      ) : slides.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
          No slides yet. Click "Add Slide" to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {slides.map((item, index) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group relative">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img src={getFullUrl(item.image_url)} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-2">
                  {canEdit && (
                    <button onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                      className="bg-white text-slate-900 px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
                      <Edit2 className="w-4 h-4" /> Edit
                    </button>
                  )}
                  {canDelete && (
                    <button onClick={() => handleDelete(item.id)}
                      className="bg-rose-500 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  )}
                </div>
                <div className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  Slide {index + 1}
                </div>
              </div>
              <div className="p-5 border-t border-slate-100">
                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">{item.eyebrow}</p>
                <h3 className="font-bold text-slate-900 text-lg">
                  {item.title} <span className="text-indigo-500">{item.highlight}</span>
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 mt-1">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <SlideModal item={editingItem} onClose={() => { setIsModalOpen(false); setEditingItem(null); }} onSave={handleSave} onUpload={handleUpload} />
      )}
    </div>
  );
}

function SlideModal({ item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState(item || { eyebrow: "", title: "", highlight: "", subtitle: "", image_url: "", mobile_image_url: "", sort_order: 0 });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit Slide" : "Add New Slide"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Eyebrow (Small text above title)</label>
            <input value={form.eyebrow || ''} onChange={e => setForm({...form, eyebrow: e.target.value})} placeholder="e.g. WELCOME TO JKKMCAS"
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Main Title (White)</label>
              <input value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Cultivating Tomorrow's"
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Highlight Text (Yellow)</label>
              <input value={form.highlight || ''} onChange={e => setForm({...form, highlight: e.target.value})} placeholder="e.g. Agricultural Leaders"
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm font-bold focus:ring-2 focus:ring-amber-500 outline-none" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subtitle / Description</label>
            <textarea rows={3} value={form.subtitle || ''} onChange={e => setForm({...form, subtitle: e.target.value})} placeholder="Short description..."
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sort Order</label>
              <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: parseInt(e.target.value)})}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">Desktop Image (1919x913)</label>
            <div className="flex gap-4 items-center">
              <div className="w-24 aspect-video rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-50 flex items-center justify-center">
                {form.image_url ? (
                  <img src={getFullUrl(form.image_url)} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-6 h-6 text-slate-300" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <input value={form.image_url || ''} onChange={e => setForm({...form, image_url: e.target.value})} placeholder="Desktop Image URL"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs outline-none" />
                <label className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition text-xs font-bold">
                  <Upload className="w-3 h-3" /> Upload Desktop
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

          <div className="space-y-1">
            <label className="text-[10px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-1">Mobile Image (1080x1350)</label>
            <div className="flex gap-4 items-center">
              <div className="w-24 aspect-[4/5] rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-50 flex items-center justify-center">
                {form.mobile_image_url ? (
                  <img src={getFullUrl(form.mobile_image_url)} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-6 h-6 text-slate-300" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <input value={form.mobile_image_url || ''} onChange={e => setForm({...form, mobile_image_url: e.target.value})} placeholder="Mobile Image URL"
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs outline-none" />
                <label className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 px-3 py-1.5 rounded-lg border border-rose-200 cursor-pointer hover:bg-rose-100 transition text-xs font-bold">
                  <Upload className="w-3 h-3" /> Upload Mobile
                  <input type="file" accept="image/*" className="hidden" onChange={async e => {
                    if (e.target.files?.[0]) {
                      const url = await onUpload(e.target.files[0]);
                      setForm({...form, mobile_image_url: url});
                    }
                  }} />
                </label>
              </div>
            </div>
          </div>

          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Update Slide" : "Add Slide"}
          </button>
        </div>
      </div>
    </div>
  );
}
