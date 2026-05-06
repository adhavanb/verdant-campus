import PageHeader from "@/components/admin/PageHeader";
import { Field } from "./GenericPage";
import UploadBox from "@/components/admin/UploadBox";

export default function Settings() {
  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure global website settings." />
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">General</h3>
          <Field label="Site title" placeholder="JKKMCAS" />
          <Field label="Tagline" placeholder="Cultivating tomorrow's leaders" />
          <Field label="Contact email" placeholder="info@jkkmcas.edu" />
          <Field label="Phone" placeholder="+91 ..." />
          <UploadBox label="Site logo" />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Profile</h3>
          <Field label="Full name" placeholder="Super Admin" />
          <Field label="Email" placeholder="admin@jkkmcas.edu" />
          <Field label="New password" placeholder="••••••••" />
          <Field label="Confirm password" placeholder="••••••••" />
          <div className="flex justify-end"><button className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Save</button></div>
        </div>
      </div>
    </div>
  );
}
