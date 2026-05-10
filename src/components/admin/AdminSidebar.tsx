import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Home, Layout, Info, GraduationCap, Users, UserSquare2,
  Newspaper, Image, FileWarning, Mail, ShieldCheck, Settings, LogOut,
  ChevronDown, X, MapPin, ScrollText, Network, MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

type Item = {
  to?: string;
  label: string;
  icon: any;
  children?: { to: string; label: string }[];
};

const menu: Item[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/home", label: "Home Management", icon: Home },
  { to: "/admin/home/slider", label: "Home Slider", icon: Image },
  { label: "Hero Banners", to: "/admin/hero", icon: Layout },
  {
    label: "About Management", icon: Info, children: [
      { to: "/admin/about/founder", label: "Founder & Trustee" },
      { to: "/admin/about", label: "Vision & Mission" },
      { to: "/admin/about/approval", label: "Approval Orders" },
      { to: "/admin/about/chairperson", label: "Chairperson Message" },
      { to: "/admin/about/secretary", label: "Secretary Message" },
      { to: "/admin/about/principal", label: "Principal Message" },
      { to: "/admin/about/governance", label: "Governance" },
    ]
  },
  {
    label: "Academics", icon: GraduationCap, children: [
      { to: "/admin/academics/department/crop-management", label: "Crop Management" },
      { to: "/admin/academics/department/crop-improvement", label: "Crop Improvement" },
      { to: "/admin/academics/department/crop-protection", label: "Crop Protection" },
      { to: "/admin/academics/department/horticulture", label: "Horticulture" },
      { to: "/admin/academics/department/social-science", label: "Social Science" },
      { to: "/admin/academics/department/life", label: "Life at Dept (Gallery)" },
      { to: "/admin/academics/programmes", label: "Programmes" },
      { to: "/admin/academics/admission", label: "Admission" },
      { to: "/admin/academics/syllabus", label: "Syllabus" },
      { to: "/admin/academics/exam-cell", label: "Exam Cell" },
      { to: "/admin/academics/co-curricular", label: "Co-curricular" },
    ]
  },
  {
    label: "Faculty", icon: Users, children: [
      { to: "/admin/faculty/profile", label: "Profile" },
      { to: "/admin/faculty/publication", label: "Publication" },
    ]
  },
  {
    label: "Students", icon: UserSquare2, children: [
      { to: "/admin/students/placement", label: "Placement Cell" },
      { to: "/admin/students/scholarship", label: "Scholarship" },
      { to: "/admin/students/anti-ragging", label: "Anti-Ragging" },
      { to: "/admin/students/ward-counseling", label: "Ward Counseling" },
      { to: "/admin/students/study-link", label: "Study Link" },
    ]
  },
  { to: "/admin/newsletter", label: "Newsletter", icon: Newspaper },
  {
    label: "Campus Gallery", icon: Image, children: [
      { to: "/admin/gallery/facilities", label: "Facilities" },
      { to: "/admin/gallery/activities", label: "Activities" },
      { to: "/admin/gallery/media", label: "Media" },
      { to: "/admin/gallery/videos", label: "Videos" },
    ]
  },
  { to: "/admin/admissions", label: "Admission Hub", icon: ScrollText },
  { to: "/admin/tenders", label: "Tender Upload", icon: FileWarning },
  { to: "/admin/messages", label: "Contact Messages", icon: Mail },
  { to: "/admin/feedback", label: "Common Feedback", icon: MessageSquare },
  { to: "/admin/admins", label: "Admins", icon: ShieldCheck },
  { to: "/admin/menus", label: "Menu Builder", icon: Network },
  { to: "/admin/settings", label: "Settings", icon: Settings },
  { to: "/admin/settings/footer", label: "Footer Settings", icon: MapPin },
];

export default function AdminSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation();
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const role = user.role;

  const filteredMenu = menu.filter(item => {
    if (role === 'super_admin') return true;
    
    if (role === 'admin') {
      const allowed = [
        "Home Management", "Home Slider", "Hero Banners", "About Management",
        "Academics", "Faculty", "Students", "Newsletter", "Campus Gallery",
        "Admission Hub", "Tender Upload", "Contact Messages", "Common Feedback"
      ];
      return allowed.includes(item.label);
    }
    
    if (role === 'editor') {
      const allowed = [
        "Home Management", "Home Slider", "Hero Banners", "About Management",
        "Academics", "Faculty", "Students", "Newsletter", "Campus Gallery",
        "Admission Hub"
      ];
      return allowed.includes(item.label);
    }
    
    return false;
  });

  const [expanded, setExpanded] = useState<string | null>(() => {
    const found = filteredMenu.find((m) => m.children?.some((c) => pathname.startsWith(c.to)));
    return found?.label ?? null;
  });

  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />}
      <aside className={cn(
        "fixed lg:sticky top-0 left-0 h-screen w-72 bg-slate-900 text-slate-100 z-50 flex flex-col transition-transform duration-300",
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-800">
          <div>
            <h2 className="font-bold text-lg leading-tight">JKKMCAS</h2>
            <p className="text-xs text-slate-400">Admin Console</p>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-300 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
          {filteredMenu.map((item) => {
            const Icon = item.icon;
            if (item.children) {
              const isOpen = expanded === item.label;
              const childActive = item.children.some((c) => pathname === c.to);
              return (
                <div key={item.label}>
                  <button
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                      childActive ? "bg-indigo-600/20 text-indigo-300" : "hover:bg-slate-800 text-slate-200"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
                  </button>
                  <div className={cn("overflow-hidden transition-all", isOpen ? "max-h-96 mt-1" : "max-h-0")}>
                    <div className="ml-9 border-l border-slate-700 pl-3 space-y-0.5 py-1">
                      {item.children.map((c) => (
                        <NavLink
                          key={c.to}
                          to={c.to}
                          onClick={onClose}
                          className={({ isActive }) => cn(
                            "block px-3 py-1.5 text-xs rounded-md transition-colors",
                            isActive ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"
                          )}
                        >
                          {c.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <NavLink
                key={item.to}
                to={item.to!}
                end={item.to === "/admin"}
                onClick={onClose}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                  isActive ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "hover:bg-slate-800 text-slate-200"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800">
          <button 
            onClick={() => {
              sessionStorage.removeItem("admin_token");
              sessionStorage.removeItem("admin_user");
              window.location.href = "/admin/login";
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-rose-600/20 hover:text-rose-300 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
