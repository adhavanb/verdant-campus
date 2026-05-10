import PageHeader from "@/components/admin/PageHeader";
import { Mail, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "@/config";
import { toast } from "sonner";

export default function Messages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const canDelete = isSuperAdmin;

  const fetchMessages = () => {
    fetch(`${API_BASE_URL}/contact_api.php`)
      .then(res => res.json())
      .then(data => {
        setMessages(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch messages");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const deleteMessage = (id: number) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    fetch(`${API_BASE_URL}/contact_api.php?id=${id}`, { method: "DELETE" })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          toast.success("Message deleted");
          fetchMessages();
        } else {
          toast.error(data.message || "Failed to delete");
        }
      });
  };

  return (
    <div>
      <PageHeader title="Contact Messages" subtitle="Enquiries received from the website contact form." />
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No contact messages found.</div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="p-5 flex gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-slate-100 text-slate-500">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-slate-900">{m.name}</p>
                  <span className="text-xs text-slate-500">&lt;{m.email}&gt;</span>
                  {m.phone && <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded ml-2">Ph: {m.phone}</span>}
                </div>
                <p className="text-sm font-medium text-slate-700 mt-1">{m.subject}</p>
                <p className="text-sm text-slate-600 mt-2 bg-slate-50 p-3 rounded-lg border border-slate-100">{m.message}</p>
                <p className="text-xs text-slate-400 mt-3">{new Date(m.created_at).toLocaleString()}</p>
              </div>
              {canDelete && (
                <button onClick={() => deleteMessage(m.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg shrink-0 h-fit">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
