import PageHeader from "@/components/admin/PageHeader";
import { stats, recentActivity } from "@/data/adminMock";
import * as Icons from "lucide-react";
import { Plus, Upload, FileText, Megaphone } from "lucide-react";

export default function Dashboard() {
  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Welcome back, Super Admin. Here's what's happening today." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = (Icons as any)[s.icon] ?? Icons.Activity;
          return (
            <div key={s.label} className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-indigo-600" />
                </div>
                <span className={`text-xs font-semibold ${s.change.startsWith("+") ? "text-emerald-600" : "text-slate-400"}`}>{s.change}</span>
              </div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {a.who[0]}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-700"><span className="font-semibold">{a.who}</span> {a.action}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { label: "Add Faculty", icon: Plus, color: "bg-indigo-50 text-indigo-600" },
              { label: "Upload Tender", icon: Upload, color: "bg-amber-50 text-amber-600" },
              { label: "Publish Newsletter", icon: FileText, color: "bg-emerald-50 text-emerald-600" },
              { label: "Send Notice", icon: Megaphone, color: "bg-rose-50 text-rose-600" },
            ].map(({ label, icon: I, color }) => (
              <button key={label} className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition text-left">
                <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center`}>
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
