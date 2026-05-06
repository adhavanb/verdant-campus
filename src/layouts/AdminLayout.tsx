import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";
import Breadcrumb from "@/components/admin/Breadcrumb";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopbar onMenu={() => setOpen(true)} />
        <main className="flex-1 p-4 lg:p-8">
          <Breadcrumb />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
