import PageHeader from "@/components/admin/PageHeader";
import { newsletters } from "@/data/adminMock";
import UploadBox from "@/components/admin/UploadBox";
import { Field } from "./GenericPage";
import { Pencil, Trash2 } from "lucide-react";

export default function Newsletter() {
  return (
    <div>
      <PageHeader title="Newsletter" subtitle="Publish newsletters and quarterly issues." />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">New issue</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Title" placeholder="Issue title" />
            <Field label="Volume label" placeholder="Vol. 13" />
          </div>
          <Field label="Summary" placeholder="Short summary..." textarea />
          <div className="grid sm:grid-cols-2 gap-4">
            <UploadBox label="Cover image" />
            <UploadBox label="PDF file" type="pdf" accept="application/pdf" />
          </div>
          <div className="flex justify-end">
            <button className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Publish</button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Past issues</h3>
          <div className="space-y-3">
            {newsletters.map((n) => (
              <div key={n.id} className="p-3 border border-slate-200 rounded-lg">
                <p className="text-xs font-bold text-slate-500">{n.vol}</p>
                <p className="text-sm font-medium text-slate-800">{n.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-400">{n.date}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${n.status === "Published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{n.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
