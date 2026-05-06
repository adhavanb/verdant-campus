import PageHeader from "@/components/admin/PageHeader";
import { faculty } from "@/data/adminMock";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";

export default function FacultyPage() {
  return (
    <div>
      <PageHeader title="Faculty Profiles" subtitle="Manage faculty members and their profiles."
        actions={<button className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"><Plus className="w-4 h-4" />Add faculty</button>} />

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <div className="flex-1 relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input placeholder="Search faculty..." className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                {["Name", "Designation", "Department", "Email", "Phone", ""].map((h) => (
                  <th key={h} className="text-left font-medium px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {faculty.map((f) => (
                <tr key={f.id} className="border-t border-slate-100 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">{f.name.split(" ").map(n=>n[0]).slice(0,2).join("")}</div>
                      {f.name}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{f.designation}</td>
                  <td className="px-4 py-3 text-slate-600">{f.department}</td>
                  <td className="px-4 py-3 text-slate-600">{f.email}</td>
                  <td className="px-4 py-3 text-slate-600">{f.phone}</td>
                  <td className="px-4 py-3 text-right">
                    <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded"><Pencil className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
