import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Edit2, Trash2, Save, X, Upload, FileText } from "lucide-react";

export default function ApprovalOrdersManager() {
  const [orders, setOrders] = useState<any[]>([]);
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
    const res = await fetch(`${API_BASE_URL}/approval_orders_api.php`);
    const data = await res.json();
    setOrders(data);
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: formData });
    const result = await res.json();
    return result.url;
  };

  const handleSave = async (form: any) => {
    const method = editingItem ? "PUT" : "POST";
    await fetch(`${API_BASE_URL}/approval_orders_api.php`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingItem ? { ...form, id: editingItem.id } : form)
    });
    setIsModalOpen(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this approval order?")) return;
    await fetch(`${API_BASE_URL}/approval_orders_api.php?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Approval Orders"
        subtitle="Manage official documents, PDFs, and approval certificates."
        actions={canEdit && (
          <button
            onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" /> Add New
          </button>
        )}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        {orders.length === 0 && (
          <div className="p-10 text-center text-slate-400">No approval orders yet. Click "Add New" to create one.</div>
        )}
        {orders.map(order => (
          <div key={order.id} className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold tracking-widest px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">{order.tag}</span>
                  <h4 className="font-bold text-slate-800">{order.title}</h4>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{order.subtitle}</p>
                {order.file_url ? (
                  <a href={getFullUrl(order.file_url)} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-600 hover:underline mt-1 inline-flex items-center gap-1">
                    <FileText className="w-3 h-3" /> View PDF
                  </a>
                ) : (
                  <span className="text-xs text-amber-500 mt-1 inline-block">⚠ No PDF uploaded</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {canEdit && (
                <button onClick={() => { setEditingItem(order); setIsModalOpen(true); }} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
              )}
              {canDelete && (
                <button onClick={() => handleDelete(order.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <ApprovalModal
          item={editingItem}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
}

function ApprovalModal({ item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState(item || { tag: "", title: "", subtitle: "", file_url: "", sort_order: 0 });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit Order" : "Add Approval Order"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <Field label="Tag (e.g. GO, MOU, ICAR)" value={form.tag} onChange={(v:string) => setForm({...form, tag: v})} />
          <Field label="Title" value={form.title} onChange={(v:string) => setForm({...form, title: v})} />
          <TextArea label="Subtitle / Description" value={form.subtitle} onChange={(v:string) => setForm({...form, subtitle: v})} />
          <Field label="Sort Order (1 = first)" value={String(form.sort_order)} onChange={(v:string) => setForm({...form, sort_order: parseInt(v)||0})} />

          {/* PDF Upload */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PDF File</label>
            <div className="flex gap-2 items-center">
              {form.file_url && (
                <a href={getFullUrl(form.file_url)} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 underline truncate max-w-[160px]">View Current PDF</a>
              )}
              <input value={form.file_url || ''} onChange={e => setForm({...form, file_url: e.target.value})} placeholder="Paste URL or upload" className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
              <label className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-200 transition shrink-0">
                <Upload className="w-5 h-5 text-slate-600" />
                <input type="file" accept=".pdf,.doc,.docx,image/*" className="hidden" onChange={async e => {
                  if (e.target.files?.[0]) {
                    const url = await onUpload(e.target.files[0]);
                    setForm({...form, file_url: url});
                  }
                }} />
              </label>
            </div>
          </div>

          <button onClick={() => onSave(form)} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Save Changes" : "Create Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <input value={value || ''} onChange={e => onChange(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  );
}

function TextArea({ label, value, onChange }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <textarea rows={3} value={value || ''} onChange={e => onChange(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  );
}
