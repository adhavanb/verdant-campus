import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { Plus, Pencil, Trash2, X, Save, Loader2 } from "lucide-react";
import { API_BASE_URL } from "@/config";

export default function Admins() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  const currentUser = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = currentUser.role === "super_admin";

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
          <X className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Access Denied</h1>
        <p className="text-slate-500 max-w-sm">You do not have the required permissions to access the administrator management system.</p>
      </div>
    );
  }

  const canDelete = isSuperAdmin;
  const canInvite = isSuperAdmin;

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/admins_api.php`);
      const data = await res.json();
      setAdmins(Array.isArray(data) ? data : []);
    } catch { setAdmins([]); }
    setLoading(false);
  };

  const handleSave = async (form: any) => {
    const method = form.id ? "PUT" : "POST";
    const res = await fetch(`${API_BASE_URL}/admins_api.php`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const result = await res.json();
    if (result.status === "success") {
      setShowModal(false);
      setEditingItem(null);
      fetchData();
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    await fetch(`${API_BASE_URL}/admins_api.php?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Admins" 
        subtitle="Manage users with administrative access."
        actions={canInvite && (
          <button 
            onClick={() => { setEditingItem(null); setShowModal(true); }}
            className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Invite Admin
          </button>
        )} 
      />

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-20 text-center text-slate-400">Loading admins...</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                {["Name", "Email", "Role", "Created At", ""].map((h) => (
                  <th key={h} className="text-left font-semibold px-4 py-3.5 uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {admins.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium text-slate-900">{a.name}</td>
                  <td className="px-4 py-4 text-slate-600">{a.email}</td>
                  <td className="px-4 py-4">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${
                      a.role === 'super_admin' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'
                    }`}>
                      {a.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-500">{new Date(a.lastLogin).toLocaleDateString()}</td>
                  <td className="px-4 py-4 text-right space-x-2">
                    {isSuperAdmin && (
                      <button 
                        onClick={() => { setEditingItem(a); setShowModal(true); }}
                        className="p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-lg transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}
                    {canDelete && (
                      <button 
                        onClick={() => handleDelete(a.id)}
                        className="p-1.5 text-rose-400 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <AdminModal 
          item={editingItem} 
          onClose={() => setShowModal(false)} 
          onSave={handleSave} 
        />
      )}
    </div>
  );
}

function AdminModal({ item, onClose, onSave }: any) {
  const [form, setForm] = useState(item || { name: "", email: "", password: "", role: "admin" });
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-bold text-slate-900">{item ? "Edit Admin" : "Invite New Admin"}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
            <input 
              value={form.name} 
              onChange={e => setForm({...form, name: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
            <input 
              value={form.email} 
              onChange={e => setForm({...form, email: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              placeholder="admin@jkkmcas.edu"
            />
          </div>
          {!item && (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Initial Password</label>
              <input 
                type="password"
                value={form.password} 
                onChange={e => setForm({...form, password: e.target.value})}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                placeholder="••••••••"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Access Role</label>
            <select 
              value={form.role} 
              onChange={e => setForm({...form, role: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            >
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          
          <button 
            disabled={submitting}
            onClick={async () => {
              setSubmitting(true);
              await onSave(form);
              setSubmitting(false);
            }}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {item ? "Update Access" : "Create Admin Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
