import PageHeader from "@/components/admin/PageHeader";
import { messages } from "@/data/adminMock";
import { Mail, Trash2 } from "lucide-react";

export default function Messages() {
  return (
    <div>
      <PageHeader title="Contact Messages" subtitle="Enquiries received from the website contact form." />
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {messages.map((m) => (
          <div key={m.id} className="p-5 flex gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${m.read ? "bg-slate-100 text-slate-500" : "bg-indigo-100 text-indigo-600"}`}>
              <Mail className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-semibold text-slate-900">{m.name}</p>
                <span className="text-xs text-slate-500">&lt;{m.email}&gt;</span>
                {!m.read && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">NEW</span>}
              </div>
              <p className="text-sm font-medium text-slate-700 mt-1">{m.subject}</p>
              <p className="text-xs text-slate-400 mt-0.5">{m.date}</p>
            </div>
            <button className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg shrink-0"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
