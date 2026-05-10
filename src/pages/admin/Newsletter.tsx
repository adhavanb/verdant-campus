import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Edit2, Trash2, Save, X, Upload, FileDown, Image, Link2 } from "lucide-react";

const QUARTERS = ["Jan - Mar", "Apr - June", "July - Sep", "Oct - Dec", "Apr - Sep"];

export default function AdminNewsletter() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canAdd = isSuperAdmin || isAdmin || isEditor;
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin || isAdmin;

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/newsletter_api.php`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch { setItems([]); }
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: formData });
    const result = await res.json();
    return result.url;
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this newsletter issue?")) return;
    await fetch(`${API_BASE_URL}/newsletter_api.php?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  const handleSave = async (form: any) => {
    const method = editingItem ? "PUT" : "POST";
    await fetch(`${API_BASE_URL}/newsletter_api.php`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingItem ? { ...form, id: editingItem.id } : form)
    });
    setIsModalOpen(false);
    setEditingItem(null);
    fetchData();
  };

  // Group by year
  const grouped: Record<string, any[]> = {};
  items.forEach(item => {
    if (!grouped[item.year]) grouped[item.year] = [];
    grouped[item.year].push(item);
  });
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  const getStatusBadge = (item: any) => {
    if (item.pdf_url) return <span className="text-xs text-emerald-600 inline-flex items-center gap-1"><FileDown className="w-3 h-3" /> PDF</span>;
    if (item.cover_url) return <span className="text-xs text-blue-600 inline-flex items-center gap-1"><Image className="w-3 h-3" /> Image</span>;
    if (item.external_link) return <span className="text-xs text-violet-600 inline-flex items-center gap-1"><Link2 className="w-3 h-3" /> Link</span>;
    return <span className="text-xs text-amber-500">⚠ No file</span>;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Newsletter"
        subtitle="Manage quarterly newsletter issues — upload PDFs, images, or add external links."
        actions={canEdit && (
          <button onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> New Issue
          </button>
        )}
      />

      {loading ? (
        <div className="p-20 text-center text-slate-400">Loading...</div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
          No newsletters yet. Click "New Issue" to create your first one.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {years.map(year => (
            <div key={year} className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-heading font-black text-2xl text-slate-300">{year}</span>
                <span className="text-xs text-slate-400">{grouped[year].length} issue(s)</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {grouped[year].map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 min-w-[220px]">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800">{item.quarter}</p>
                      {getStatusBadge(item)}
                    </div>
                    {canEdit && (
                      <button onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {canDelete && (
                      <button onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <NewsletterModal
          item={editingItem}
          onClose={() => { setIsModalOpen(false); setEditingItem(null); }}
          onSave={handleSave}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
}

function NewsletterModal({ item, onClose, onSave, onUpload }: any) {
  const currentYear = new Date().getFullYear();
  const YEARS = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const [form, setForm] = useState(item || {
    title: "", vol: "", summary: "", year: currentYear, quarter: "Jan - Mar", status: "Published", cover_url: "", pdf_url: "", external_link: ""
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit Issue" : "New Newsletter Issue"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Year & Quarter */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Year</label>
              <select value={form.year} onChange={e => setForm({...form, year: parseInt(e.target.value)})}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quarter</label>
              <select value={form.quarter} onChange={e => setForm({...form, quarter: e.target.value})}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                {QUARTERS.map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Title (optional)</label>
            <input value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. JKKMCAS Newsletter"
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          {/* Separator */}
          <div className="border-t border-slate-200 pt-3">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Attach file (choose any one)</p>
          </div>

          {/* 1. PDF Upload */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
              <FileDown className="w-3 h-3" /> PDF File
            </label>
            <div className="flex gap-2 items-center">
              <input value={form.pdf_url || ''} onChange={e => setForm({...form, pdf_url: e.target.value})} placeholder="Upload PDF"
                className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
              <label className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 cursor-pointer hover:bg-emerald-100 transition shrink-0">
                <Upload className="w-5 h-5 text-emerald-600" />
                <input type="file" accept=".pdf" className="hidden" onChange={async e => {
                  if (e.target.files?.[0]) {
                    const url = await onUpload(e.target.files[0]);
                    setForm({...form, pdf_url: url});
                  }
                }} />
              </label>
            </div>
          </div>

          {/* 2. Image Upload */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1">
              <Image className="w-3 h-3" /> Cover Image
            </label>
            <div className="flex gap-2 items-center">
              {form.cover_url && (
                <div className="w-10 h-10 rounded overflow-hidden border border-slate-200 shrink-0">
                  <img src={getFullUrl(form.cover_url)} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <input value={form.cover_url || ''} onChange={e => setForm({...form, cover_url: e.target.value})} placeholder="Upload image"
                className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              <label className="bg-blue-50 p-2.5 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition shrink-0">
                <Upload className="w-5 h-5 text-blue-600" />
                <input type="file" accept="image/*" className="hidden" onChange={async e => {
                  if (e.target.files?.[0]) {
                    const url = await onUpload(e.target.files[0]);
                    setForm({...form, cover_url: url});
                  }
                }} />
              </label>
            </div>
          </div>

          {/* 3. External Link */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-violet-600 uppercase tracking-widest flex items-center gap-1">
              <Link2 className="w-3 h-3" /> External Link (Google Drive, etc.)
            </label>
            <input value={form.external_link || ''} onChange={e => setForm({...form, external_link: e.target.value})}
              placeholder="https://drive.google.com/..."
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
          </div>

          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Save Changes" : "Create Issue"}
          </button>
        </div>
      </div>
    </div>
  );
}
