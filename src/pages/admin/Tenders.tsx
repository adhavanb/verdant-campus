import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Edit2, Trash2, Save, X, Upload, FileText, FileDown } from "lucide-react";

export default function AdminTenders() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const canEdit = isSuperAdmin || isAdmin;
  const canDelete = isSuperAdmin;

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/tender_api.php`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch { setItems([]); }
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
    if (!confirm("Delete this tender?")) return;
    await fetch(`${API_BASE_URL}/tender_api.php?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  const handleSave = async (form: any) => {
    const method = editingItem ? "PUT" : "POST";
    const payload = editingItem ? { ...form, id: editingItem.id } : form;
    await fetch(`${API_BASE_URL}/tender_api.php`, {
      method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    });
    setIsModalOpen(false);
    setEditingItem(null);
    fetchData();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tender Upload"
        subtitle="Publish tender notices with PDF attachments."
        actions={canEdit && (
          <button onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> New Tender
          </button>
        )}
      />

      {loading ? (
        <div className="p-20 text-center text-slate-400">Loading...</div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
          No tenders yet. Click "New Tender" to publish one.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
          {items.map(item => (
            <div key={item.id} className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.status === 'Open' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {item.status}
                    </span>
                    {item.ref && <span className="text-xs text-slate-400">{item.ref}</span>}
                  </div>
                  <h4 className="font-bold text-slate-800">{item.title || item.description}</h4>
                  <div className="flex gap-4 text-xs text-slate-400 mt-1">
                    {item.opening_date && <span>Open: {item.opening_date}</span>}
                    {item.closing_date && <span>Close: {item.closing_date}</span>}
                  </div>
                  {item.file_url && (
                    <a href={getFullUrl(item.file_url)} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 hover:underline inline-flex items-center gap-1 mt-1">
                      <FileDown className="w-3 h-3" /> View PDF
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {canEdit && (
                  <button onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
                {canDelete && (
                  <button onClick={() => handleDelete(item.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <TenderModal item={editingItem} onClose={() => { setIsModalOpen(false); setEditingItem(null); }} onSave={handleSave} onUpload={handleUpload} />
      )}
    </div>
  );
}

function TenderModal({ item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState(item || {
    ref: "", title: "", description: "", opening_date: "", closing_date: "", status: "Open", file_url: ""
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit Tender" : "New Tender"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Reference No." value={form.ref} onChange={(v:string) => setForm({...form, ref: v})} placeholder="JKK/2026/05" />
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</label>
              <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>

          <Field label="Title" value={form.title} onChange={(v:string) => setForm({...form, title: v})} placeholder="Brief tender title" />
          
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
            <textarea rows={3} value={form.description || ''} onChange={e => setForm({...form, description: e.target.value})} placeholder="Tender details..."
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Opening Date" value={form.opening_date} onChange={(v:string) => setForm({...form, opening_date: v})} placeholder="02-09-2024" />
            <Field label="Closing Date" value={form.closing_date} onChange={(v:string) => setForm({...form, closing_date: v})} placeholder="23-09-2024" />
          </div>

          {/* PDF Upload */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1">
              <FileDown className="w-3 h-3" /> Tender PDF
            </label>
            <div className="flex gap-2 items-center">
              {form.file_url && (
                <a href={getFullUrl(form.file_url)} target="_blank" rel="noreferrer" className="text-xs text-emerald-600 underline shrink-0">View</a>
              )}
              <input value={form.file_url || ''} onChange={e => setForm({...form, file_url: e.target.value})} placeholder="Upload PDF"
                className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
              <label className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 cursor-pointer hover:bg-emerald-100 transition shrink-0">
                <Upload className="w-5 h-5 text-emerald-600" />
                <input type="file" accept=".pdf" className="hidden" onChange={async e => {
                  if (e.target.files?.[0]) { const url = await onUpload(e.target.files[0]); setForm({...form, file_url: url}); }
                }} />
              </label>
            </div>
          </div>

          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Update Tender" : "Publish Tender"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <input value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  );
}
