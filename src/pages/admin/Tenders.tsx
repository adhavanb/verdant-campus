import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { tenders } from "@/data/adminMock";
import { Plus, FileText, Trash2, Pencil } from "lucide-react";
import { Field } from "./GenericPage";

export default function Tenders() {
  return (
    <div>
      <PageHeader title="Tender Upload" subtitle="Publish tender notices with PDF attachments." />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Plus className="w-4 h-4" /> New tender</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Reference no." placeholder="JKK/2026/05" />
            <Field label="Deadline" placeholder="2026-06-30" />
          </div>
          <Field label="Title" placeholder="Brief title of the tender" />
          <Field label="Description" placeholder="Tender details..." textarea />
          <UploadBox label="Tender PDF" type="pdf" accept="application/pdf" />
          <div className="flex justify-end">
            <button className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Publish tender</button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Active tenders</h3>
          <div className="space-y-3">
            {tenders.map((t) => (
              <div key={t.id} className="p-3 border border-slate-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-indigo-600 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-500">{t.ref}</p>
                    <p className="text-sm font-medium text-slate-800 truncate">{t.title}</p>
                    <p className="text-xs text-slate-400 mt-1">Due {t.deadline}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${t.status === "Open" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{t.status}</span>
                </div>
                <div className="flex justify-end gap-1 mt-2">
                  <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded"><Pencil className="w-3.5 h-3.5" /></button>
                  <button className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
