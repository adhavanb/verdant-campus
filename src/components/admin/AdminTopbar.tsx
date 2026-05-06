import { Bell, Menu, Search, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminTopbar({ onMenu }: { onMenu: () => void }) {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-16 flex items-center px-4 lg:px-6 gap-4">
      <button onClick={onMenu} className="lg:hidden text-slate-700 hover:text-indigo-600">
        <Menu className="w-6 h-6" />
      </button>

      <div className="flex-1 max-w-md relative hidden sm:block">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Search..."
          className="w-full pl-10 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
        />
      </div>

      <div className="flex-1 sm:hidden" />

      <button className="relative p-2 hover:bg-slate-100 rounded-lg transition" aria-label="Notifications">
        <Bell className="w-5 h-5 text-slate-700" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
      </button>

      <div className="relative">
        <button onClick={() => setOpen(!open)} className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-lg transition">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">SA</div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-slate-800 leading-tight">Super Admin</p>
            <p className="text-xs text-slate-500">admin@jkkmcas.edu</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </button>
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-20 animate-in fade-in slide-in-from-top-2 duration-150">
              <button onClick={() => { setOpen(false); nav("/admin/settings"); }} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <User className="w-4 h-4" /> My Profile
              </button>
              <button onClick={() => { setOpen(false); nav("/admin/settings"); }} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <Settings className="w-4 h-4" /> Settings
              </button>
              <div className="border-t border-slate-100 my-1" />
              <button onClick={() => { setOpen(false); nav("/admin/login"); }} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
