import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Save, X, Search, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL } from "@/config";

interface MenuItem {
  id: number;
  label: string;
  to: string;
  parent_id: number | null;
  sort_order: number;
  children?: MenuItem[];
}

export default function MenuAdmin() {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [flatMenus, setFlatMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
          <X className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Access Denied</h1>
        <p className="text-slate-500 max-w-sm">You do not have the required permissions to access the navigation menu management system.</p>
      </div>
    );
  }
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState<MenuItem | null>(null);
  
  const [formData, setFormData] = useState({
    label: "",
    to: "",
    parent_id: "" as string | number,
    sort_order: 0
  });

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      // Fetch both tree and flat structures
      const [treeRes, flatRes] = await Promise.all([
        fetch(`${API_BASE_URL}/menu_api.php`),
        fetch(`${API_BASE_URL}/menu_api.php?flat=true`)
      ]);
      
      const tree = await treeRes.json();
      const flat = await flatRes.json();
      
      setMenus(Array.isArray(tree) ? tree : []);
      setFlatMenus(Array.isArray(flat) ? flat : []);
    } catch (error) {
      toast.error("Failed to fetch menus");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (menu: MenuItem | null = null) => {
    if (menu) {
      setEditingMenu(menu);
      setFormData({
        label: menu.label,
        to: menu.to,
        parent_id: menu.parent_id || "",
        sort_order: menu.sort_order
      });
    } else {
      setEditingMenu(null);
      setFormData({
        label: "",
        to: "/",
        parent_id: "",
        sort_order: flatMenus.length + 1
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        id: editingMenu?.id,
        parent_id: formData.parent_id === "" ? null : Number(formData.parent_id)
      };

      const res = await fetch(`${API_BASE_URL}/menu_api.php`, {
        method: editingMenu ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (data.status) {
        toast.success(data.message);
        setIsModalOpen(false);
        fetchMenus();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to save menu");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure? This will also delete any sub-menus inside it!")) return;
    
    try {
      const res = await fetch(`${API_BASE_URL}/menu_api.php?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.status) {
        toast.success(data.message);
        fetchMenus();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to delete menu");
    }
  };

  // Basic recursive rendering for the tree
  const renderTree = (items: MenuItem[], depth = 0) => {
    return items.map((item) => (
      <div key={item.id} className="w-full">
        <div 
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl mb-2 hover:border-indigo-200 transition-colors"
          style={{ marginLeft: `${depth * 2}rem` }}
        >
          <div className="flex items-center gap-4">
            <GripVertical className="w-4 h-4 text-slate-300 cursor-move" />
            <div>
              <h3 className="font-semibold text-slate-800">{item.label}</h3>
              <p className="text-xs text-slate-500 font-mono">{item.to}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => openModal(item)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            {isSuperAdmin && (
              <button 
                onClick={() => handleDelete(item.id)}
                className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        {item.children && renderTree(item.children, depth + 1)}
      </div>
    ));
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Menu Management</h1>
          <p className="text-sm text-slate-500">Add or edit website navigation links</p>
        </div>
        {isSuperAdmin && (
          <button
            onClick={() => openModal()}
            className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Menu Item
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        {loading ? (
          <div className="text-center py-10 text-slate-500">Loading menus...</div>
        ) : menus.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            No menus found. Did you run the SQL script?
          </div>
        ) : (
          <div className="space-y-1">
            {renderTree(menus)}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-800">
                {editingMenu ? "Edit Menu Item" : "Add New Menu"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Label / Name</label>
                <input
                  required
                  type="text"
                  value={formData.label}
                  onChange={(e) => setFormData({...formData, label: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  placeholder="e.g. About Us"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">URL / Path</label>
                <input
                  required
                  type="text"
                  value={formData.to}
                  onChange={(e) => setFormData({...formData, to: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:outline-none font-mono text-sm"
                  placeholder="e.g. /about"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Parent Menu</label>
                <select
                  value={formData.parent_id}
                  onChange={(e) => setFormData({...formData, parent_id: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  <option value="">-- None (Top Level) --</option>
                  {flatMenus.filter(m => m.id !== editingMenu?.id).map(m => (
                    <option key={m.id} value={m.id}>{m.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
