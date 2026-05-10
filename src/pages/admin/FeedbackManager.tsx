import PageHeader from "@/components/admin/PageHeader";
import { MessageSquare, Trash2, Mail, UserCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "@/config";
import { toast } from "sonner";

export default function FeedbackManager() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const canDelete = isSuperAdmin || isAdmin;

  const fetchItems = () => {
    fetch(`${API_BASE_URL}/feedback_api.php`)
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch feedback");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const deleteItem = (id: number) => {
    if (!confirm("Are you sure you want to delete this feedback?")) return;
    fetch(`${API_BASE_URL}/feedback_api.php?id=${id}`, { method: "DELETE" })
      .then(res => res.json())
      .then(data => {
        if (data.status) {
          toast.success("Feedback deleted");
          fetchItems();
        } else {
          toast.error(data.message || "Failed to delete");
        }
      });
  };

  return (
    <div>
      <PageHeader title="Common Feedback" subtitle="View and manage feedback submitted by students, parents, and alumni." />
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-slate-500">
            <div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            Loading feedback...
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <MessageSquare className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            No feedback found yet.
          </div>
        ) : (
          items.map((m) => (
            <div key={m.id} className="p-6 flex gap-5 hover:bg-slate-50/50 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0 shadow-sm">
                <UserCircle className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider rounded-lg">
                    {m.user_type}
                  </span>
                  {m.email && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Mail className="w-3.5 h-3.5" />
                      {m.email}
                    </div>
                  )}
                </div>
                <div className="mt-3 relative">
                  <div className="absolute -left-3 top-0 bottom-0 w-1 bg-indigo-100 rounded-full" />
                  <p className="text-sm text-slate-700 leading-relaxed pl-3 italic">"{m.comments}"</p>
                </div>
                <p className="text-[10px] font-medium text-slate-400 mt-4 uppercase tracking-widest">
                  {new Date(m.created_at).toLocaleString('en-US', { 
                    day: 'numeric', 
                    month: 'short', 
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              {canDelete && (
                <button 
                  onClick={() => deleteItem(m.id)} 
                  className="p-3 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl shrink-0 h-fit transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
