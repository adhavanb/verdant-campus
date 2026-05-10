import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Edit2, Trash2, Save, X, Upload, Users, Landmark, BookOpenCheck, ShieldCheck } from "lucide-react";

const TABS = [
  { key: "advisory", label: "Advisory Committee", icon: Users },
  { key: "council",  label: "Governing Council",  icon: Landmark },
  { key: "bos",      label: "Board of Studies",   icon: BookOpenCheck },
  { key: "women",    label: "Women Committee",     icon: ShieldCheck },
];

export default function GovernanceManager() {
  const [activeTab, setActiveTab] = useState("advisory");
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const canEdit = isSuperAdmin || isAdmin;
  const canDelete = isSuperAdmin;

  useEffect(() => { fetchData(); }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE_URL}/governance_api.php?section=${activeTab}`);
    const data = await res.json();
    setItems(data);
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
    await fetch(`${API_BASE_URL}/governance_api.php?section=${activeTab}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingItem ? { ...form, id: editingItem.id } : form)
    });
    setIsModalOpen(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this entry?")) return;
    await fetch(`${API_BASE_URL}/governance_api.php?section=${activeTab}&id=${id}`, { method: "DELETE" });
    fetchData();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Governance Management"
        subtitle="Manage Advisory Committee, Governing Council, Board of Studies, and Women's Committee."
        actions={canEdit && (
          <button onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> Add New
          </button>
        )}
      />

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
        {TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab.key ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}>
              <Icon className="w-4 h-4" />{tab.label}
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        {loading && <div className="p-10 text-center text-slate-400">Loading...</div>}
        {!loading && items.length === 0 && (
          <div className="p-10 text-center text-slate-400">No entries yet. Click "Add New" to create one.</div>
        )}
        {!loading && items.map(item => (
          <div key={item.id} className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              {activeTab === 'advisory' && (
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200 bg-slate-100 shrink-0">
                  <img src={item.photo_url ? getFullUrl(item.photo_url) : `https://api.dicebear.com/7.x/initials/svg?seed=${item.name}`}
                    alt={item.name} className="w-full h-full object-cover" />
                </div>
              )}
              <div>
                <h4 className="font-bold text-slate-800">{item.name}</h4>
                <p className="text-xs text-slate-400">{item.title || item.designation}</p>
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

      {isModalOpen && (
        <GovernanceModal
          section={activeTab}
          item={editingItem}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
}

function GovernanceModal({ section, item, onClose, onSave, onUpload }: any) {
  const isAdvisory = section === 'advisory';
  const [form, setForm] = useState(item || {
    name: "", title: "", description: "", photo_url: "", designation: "", sort_order: 0
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit Entry" : "Add New Entry"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <Field label="Name" value={form.name} onChange={(v:string) => setForm({...form, name: v})} />

          {isAdvisory ? (
            <>
              <Field label="Title / Position" value={form.title} onChange={(v:string) => setForm({...form, title: v})} />
              <TextArea label="Description / Bio" value={form.description} onChange={(v:string) => setForm({...form, description: v})} rows={5} />
              {/* Photo Upload */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Photo</label>
                <div className="flex gap-2 items-center">
                  {form.photo_url && (
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 shrink-0">
                      <img src={getFullUrl(form.photo_url)} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <input value={form.photo_url || ''} onChange={e => setForm({...form, photo_url: e.target.value})}
                    placeholder="Paste URL or upload" className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                  <label className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-200 transition shrink-0">
                    <Upload className="w-5 h-5 text-slate-600" />
                    <input type="file" accept="image/*" className="hidden" onChange={async e => {
                      if (e.target.files?.[0]) {
                        const url = await onUpload(e.target.files[0]);
                        setForm({...form, photo_url: url});
                      }
                    }} />
                  </label>
                </div>
              </div>
            </>
          ) : (
            <Field label="Designation / Role" value={form.designation} onChange={(v:string) => setForm({...form, designation: v})} />
          )}

          <Field label="Sort Order (1 = first)" value={String(form.sort_order)} onChange={(v:string) => setForm({...form, sort_order: parseInt(v)||0})} />

          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Save Changes" : "Create Entry"}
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

function TextArea({ label, value, onChange, rows = 4 }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <textarea rows={rows} value={value || ''} onChange={e => onChange(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  );
}
