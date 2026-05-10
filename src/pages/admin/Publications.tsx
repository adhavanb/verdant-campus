import { useEffect, useState, useMemo } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { Plus, Pencil, Trash2, BookOpen, Search, X, Link as LinkIcon, FileText } from "lucide-react";
import { API_BASE_URL } from "@/config";

interface Publication {
  id: string;
  title: string;
  author: string;
  type: string;
  details: string;
  link?: string;
  image_url?: string;
}

function PublicationFormModal({ 
  pub, 
  onClose, 
  onSave 
}: { 
  pub: any; 
  onClose: () => void; 
  onSave: (data: any) => void 
}) {
  const [formData, setFormData] = useState({
    title: pub?.title || "",
    author: pub?.author || "",
    type: pub?.type || "Research Article",
    details: pub?.details || "",
    link: pub?.link || "",
    image_url: pub?.image_url || ""
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-800 text-white">
          <h2 className="font-bold">{pub ? "Edit Publication" : "Add New Publication"}</h2>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Title</label>
            <textarea 
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              rows={3}
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              placeholder="Full title of the book or article"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Author</label>
              <input 
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                value={formData.author}
                onChange={e => setFormData({...formData, author: e.target.value})}
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Type</label>
              <select 
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option>Research Article</option>
                <option>Book</option>
                <option>Book Chapter</option>
                <option>Manual</option>
                <option>Varieties/Tech</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Details (Publisher, Year, etc.)</label>
            <input 
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              value={formData.details}
              onChange={e => setFormData({...formData, details: e.target.value})}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Link (Optional)</label>
            <input 
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              value={formData.link}
              onChange={e => setFormData({...formData, link: e.target.value})}
              placeholder="https://doi.org/..."
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Image URL (Optional)</label>
            <input 
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              value={formData.image_url}
              onChange={e => setFormData({...formData, image_url: e.target.value})}
              placeholder="/uploads/publications/book1.jpg"
            />
          </div>
          <button 
            onClick={() => onSave(formData)}
            className="w-full bg-indigo-700 text-white py-3 rounded-xl font-bold hover:bg-indigo-800 transition"
          >
            {pub ? "Update Publication" : "Save Publication"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPublications() {
  const [pubs, setPubs] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPub, setEditingPub] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const canEdit = isSuperAdmin || user.role === "editor";

  useEffect(() => {
    fetchPubs();
  }, []);

  const fetchPubs = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/publications_api.php`);
      const data = await res.json();
      setPubs(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching pubs:", err);
    }
  };

  const handleSave = async (data: any) => {
    const method = editingPub ? "PUT" : "POST";
    const body = editingPub ? { ...data, id: editingPub.id } : data;

    try {
      const res = await fetch(`${API_BASE_URL}/publications_api.php`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const result = await res.json();
      
      if (result.status === "success") {
        fetchPubs();
        setIsFormOpen(false);
        setEditingPub(null);
      }
    } catch (err) {
      alert("Error saving publication.");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this publication?")) {
      try {
        await fetch(`${API_BASE_URL}/publications_api.php?id=${id}`, { method: "DELETE" });
        setPubs(prev => prev.filter(p => p.id !== id));
      } catch (err) {
        alert("Failed to delete.");
      }
    }
  };

  const filtered = useMemo(() => {
    return pubs.filter(p => 
      p.title.toLowerCase().includes(search.toLowerCase()) || 
      p.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, pubs]);

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Faculty Publications" 
        subtitle={`${pubs.length} Books and Research Articles listed.`}
        actions={canEdit && (
          <button 
            onClick={() => { setEditingPub(null); setIsFormOpen(true); }}
            className="bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-800 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Publication
          </button>
        )}
      />

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search by title or author..."
          className="flex-1 text-sm outline-none"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-slate-400">Loading publications...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Publication Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Author</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(pub => (
                <tr key={pub.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex gap-4">
                      <div className="p-2 bg-indigo-50 rounded-lg shrink-0 overflow-hidden w-12 h-16 flex items-center justify-center">
                        {pub.image_url ? (
                          <img src={`${pub.image_url.startsWith('http') ? '' : API_BASE_URL.replace('/api', '')}${pub.image_url}`} className="w-full h-full object-cover" />
                        ) : pub.type === 'Book' ? (
                          <BookOpen className="w-5 h-5 text-indigo-600" />
                        ) : (
                          <FileText className="w-5 h-5 text-slate-600" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-tight mb-1">{pub.title}</p>
                        <p className="text-xs text-slate-500">{pub.details}</p>
                        {pub.link && (
                          <a href={pub.link} target="_blank" className="text-[10px] text-indigo-600 flex items-center gap-1 mt-1 font-bold">
                            <LinkIcon className="w-3 h-3" /> View Publication
                          </a>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-700">{pub.author}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {pub.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {canEdit && (
                        <button 
                          onClick={() => { setEditingPub(pub); setIsFormOpen(true); }}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      )}
                      {isSuperAdmin && (
                        <button 
                          onClick={() => handleDelete(pub.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isFormOpen && (
        <PublicationFormModal 
          pub={editingPub} 
          onClose={() => setIsFormOpen(false)} 
          onSave={handleSave} 
        />
      )}
    </div>
  );
}
