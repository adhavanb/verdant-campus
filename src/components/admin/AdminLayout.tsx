import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutDashboard, FileText, GraduationCap, Users, Newspaper,
  Image, FileWarning, Settings, LogOut, Mail, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/admin/pages", icon: FileText, label: "Pages" },
  { to: "/admin/departments", icon: GraduationCap, label: "Departments" },
  { to: "/admin/faculty", icon: Users, label: "Faculty" },
  { to: "/admin/academics", icon: BookOpen, label: "Academics Page" },
  { to: "/admin/news", icon: Newspaper, label: "News & Newsletter" },
  { to: "/admin/gallery", icon: Image, label: "Campus Gallery" },
  { to: "/admin/tenders", icon: FileWarning, label: "Tenders" },
  { to: "/admin/messages", icon: Mail, label: "Contact Messages" },
  { to: "/admin/settings", icon: Settings, label: "Settings" },
];

export default function AdminLayout() {
  const { signOut, user } = useAuth();
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex bg-muted/20">
      <aside className="w-64 bg-background border-r flex flex-col">
        <div className="p-5 border-b">
          <h2 className="font-bold text-lg">JKKMCAS Admin</h2>
          <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t space-y-2">
          <Button variant="outline" size="sm" className="w-full" onClick={() => nav("/")}>View site</Button>
          <Button variant="ghost" size="sm" className="w-full justify-start" onClick={async () => { await signOut(); nav("/auth"); }}>
            <LogOut className="w-4 h-4 mr-2" /> Sign out
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
