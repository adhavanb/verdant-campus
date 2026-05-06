import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { ReactNode } from "react";
import { useParams } from "react-router-dom";

export function PlaceholderForm({ title, subtitle, children, listTitle, items }: {
  title: string; subtitle?: string; children?: ReactNode;
  listTitle?: string; items?: { id: number; label: string; sub?: string }[];
}) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle}
        actions={<button className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"><Plus className="w-4 h-4" />Add new</button>} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Content</h3>
          <Field label="Title" placeholder="Section title" />
          <Field label="Subtitle" placeholder="Short subtitle" />
          <Field label="Body" placeholder="Write content..." textarea />
          {children}
          <div className="grid sm:grid-cols-2 gap-4">
            <UploadBox label="Cover image" />
            <UploadBox label="Attachment (PDF)" type="pdf" accept="application/pdf" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button className="px-4 py-2 text-sm rounded-lg border border-slate-300 hover:bg-slate-50">Cancel</button>
            <button className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Save changes</button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">{listTitle ?? "Existing entries"}</h3>
          <div className="space-y-2">
            {(items ?? [
              { id: 1, label: "Sample entry 1", sub: "Updated yesterday" },
              { id: 2, label: "Sample entry 2", sub: "Updated last week" },
            ]).map((it) => (
              <div key={it.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-indigo-300 transition">
                <div>
                  <p className="text-sm font-medium text-slate-800">{it.label}</p>
                  {it.sub && <p className="text-xs text-slate-400">{it.sub}</p>}
                </div>
                <div className="flex gap-1">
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

export function Field({ label, placeholder, textarea }: { label: string; placeholder?: string; textarea?: boolean }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-700 mb-1 block">{label}</label>
      {textarea ? (
        <textarea rows={4} placeholder={placeholder} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
      ) : (
        <input placeholder={placeholder} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
      )}
    </div>
  );
}

export default function GenericPage() {
  const params = useParams();
  const slug = Object.values(params).filter(Boolean).join(" / ") || "Page";
  return <PlaceholderForm title={slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} subtitle="Edit and manage this section content." />;
}
