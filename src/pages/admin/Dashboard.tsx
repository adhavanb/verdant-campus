import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { 
  Plus, Upload, FileText, Megaphone, FileWarning, Image, 
  Layout, Mail, Newspaper, FolderOpen, Settings, MapPin, MessageSquare 
} from "lucide-react";
import { API_BASE_URL } from "@/config";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <div className="w-20 h-20 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mb-4">
          <Layout className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Dashboard Restricted</h1>
        <p className="text-slate-500 max-w-sm">The administrative dashboard overview is restricted to Super Administrators. Please use the sidebar to access your assigned modules.</p>
      </div>
    );
  }

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = () => {
      fetch(`${API_BASE_URL}/dashboard_stats_api.php`)
        .then(res => res.json())
        .then(resData => setData(resData))
        .catch(() => {})
        .finally(() => setLoading(false));
    };

    load();
    const interval = setInterval(load, 10000); // Auto-refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const counts = data?.stats;
  const recentActivity = data?.recentActivity || [];

  const stats = [
    { label: "Active Tenders", value: counts?.tenders || 0, icon: FileWarning, color: "bg-amber-50 text-amber-600" },
    { label: "Gallery Photos", value: counts?.gallery || 0, icon: Image, color: "bg-indigo-50 text-indigo-600" },
    { label: "Gallery Folders", value: counts?.folders || 0, icon: FolderOpen, color: "bg-blue-50 text-blue-600" },
    { label: "Page Banners", value: counts?.heroes || 0, icon: Layout, color: "bg-emerald-50 text-emerald-600" },
    { label: "Newsletters", value: counts?.newsletter || 0, icon: Newspaper, color: "bg-purple-50 text-purple-600" },
    { label: "Total Messages", value: counts?.messages || 0, icon: Mail, color: "bg-rose-50 text-rose-600" },
  ];

  const quickActions = [
    { label: "Manage Hero Banners", icon: Layout, to: "/admin/hero", color: "bg-emerald-50 text-emerald-600" },
    { label: "Upload New Tender", icon: Upload, to: "/admin/tenders", color: "bg-amber-50 text-amber-600" },
    { label: "Manage Gallery", icon: Image, to: "/admin/gallery/campus", color: "bg-indigo-50 text-indigo-600" },
    { label: "Publish Newsletter", icon: Newspaper, to: "/admin/newsletter", color: "bg-purple-50 text-purple-600" },
    { label: "Footer & Contact", icon: MapPin, to: "/admin/settings/footer", color: "bg-blue-50 text-blue-600" },
    { label: "View Messages", icon: Mail, to: "/admin/messages", color: "bg-rose-50 text-rose-600" },
    { label: "Common Feedback", icon: MessageSquare, to: "/admin/feedback", color: "bg-indigo-50 text-indigo-600" },
    { label: "Manage Faculty", icon: Plus, to: "/admin/faculty/profile", color: "bg-slate-50 text-slate-600" },
    { label: "System Settings", icon: Settings, to: "/admin/settings", color: "bg-slate-50 text-slate-600" },
  ];

  return (
    <div className="pb-10">
      <PageHeader title="Dashboard" subtitle="Welcome back, Super Admin. Here's what's happening today." />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center`}>
                <s.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">{loading ? "..." : s.value}</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <div className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.length > 0 ? recentActivity.map((a: any, i: number) => (
              <div 
                key={i} 
                onClick={() => { if(a.link && a.link !== '#') navigate(a.link); }}
                className="flex items-start gap-3 p-3 border-b border-slate-100 last:border-0 cursor-pointer hover:bg-slate-50 rounded-xl transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {a.who ? a.who[0].toUpperCase() : 'S'}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-700 group-hover:text-indigo-700 transition-colors"><span className="font-semibold">{a.who}</span> {a.action}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            )) : (
              <p className="text-sm text-slate-500">No recent activity found.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <div className="w-1.5 h-6 bg-amber-500 rounded-full" />
            Quick Actions
          </h2>
          <div className="space-y-2">
            {quickActions.map(({ label, icon: I, color, to }) => (
              <button 
                key={label} 
                onClick={() => navigate(to)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition text-left group border border-transparent hover:border-slate-100"
              >
                <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <I className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-slate-700">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
