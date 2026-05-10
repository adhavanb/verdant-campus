import { Bell, Menu, Search, ChevronDown, User, Settings, LogOut, FileText, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "@/config";

export default function AdminTopbar({ onMenu }: { onMenu: () => void }) {
  const [openUser, setOpenUser] = useState(false);
  const [openNotif, setOpenNotif] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const nav = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const role = user.role || "editor";

  const getRoleData = (r: string) => {
    switch (r) {
      case "super_admin": return { label: "Super Admin", color: "from-indigo-500 to-purple-600", initial: "SA" };
      case "admin": return { label: "Administrator", color: "from-blue-500 to-cyan-600", initial: "AD" };
      default: return { label: "Editor", color: "from-emerald-500 to-teal-600", initial: "ED" };
    }
  };

  const roleData = getRoleData(role);

  useEffect(() => {
    fetch(`${API_BASE_URL}/dashboard_stats_api.php`)
      .then(r => r.json())
      .then(res => {
        if (res.notifications) setNotifications(res.notifications);
      })
      .catch(() => { });
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Search results based on actual sidebar pages
  const searchItems = [
    { name: "Dashboard", path: "/admin" },
    { name: "Home Management", path: "/admin/home" },
    { name: "Home Slider", path: "/admin/home/slider" },
    { name: "Hero Banners", path: "/admin/hero" },
    { name: "Founder & Trustee", path: "/admin/about/founder" },
    { name: "Vision & Mission", path: "/admin/about" },
    { name: "Approval Orders", path: "/admin/about/approval" },
    { name: "Chairperson Message", path: "/admin/about/chairperson" },
    { name: "Secretary Message", path: "/admin/about/secretary" },
    { name: "Principal Message", path: "/admin/about/principal" },
    { name: "Governance", path: "/admin/about/governance" },
    { name: "Crop Management", path: "/admin/academics/department/crop-management" },
    { name: "Crop Improvement", path: "/admin/academics/department/crop-improvement" },
    { name: "Crop Protection", path: "/admin/academics/department/crop-protection" },
    { name: "Horticulture", path: "/admin/academics/department/horticulture" },
    { name: "Social Science", path: "/admin/academics/department/social-science" },
    { name: "Life at Dept (Gallery)", path: "/admin/academics/department/life" },
    { name: "Programmes", path: "/admin/academics/programmes" },
    { name: "Admission (Academics)", path: "/admin/academics/admission" },
    { name: "Syllabus", path: "/admin/academics/syllabus" },
    { name: "Exam Cell", path: "/admin/academics/exam-cell" },
    { name: "Co-curricular", path: "/admin/academics/co-curricular" },
    { name: "Faculty Profile", path: "/admin/faculty/profile" },
    { name: "Faculty Publication", path: "/admin/faculty/publication" },
    { name: "Placement Cell (Students)", path: "/admin/students/placement" },
    { name: "Scholarship (Students)", path: "/admin/students/scholarship" },
    { name: "Anti-Ragging (Students)", path: "/admin/students/anti-ragging" },
    { name: "Ward Counseling (Students)", path: "/admin/students/ward-counseling" },
    { name: "Study Link (Students)", path: "/admin/students/study-link" },
    { name: "Feedback (Common)", path: "/admin/feedback" },
    { name: "Newsletter", path: "/admin/newsletter" },
    { name: "Gallery - Facilities", path: "/admin/gallery/facilities" },
    { name: "Gallery - Activities", path: "/admin/gallery/activities" },
    { name: "Gallery - Media", path: "/admin/gallery/media" },
    { name: "Gallery - Videos", path: "/admin/gallery/videos" },
    { name: "Admission Hub", path: "/admin/admissions" },
    { name: "Feedback Hub", path: "/admin/feedback" },
    { name: "Tender Upload", path: "/admin/tenders" },
    { name: "Contact Messages", path: "/admin/messages" },
    { name: "Admins", path: "/admin/admins" },
    { name: "Menu Builder", path: "/admin/menus" },
    { name: "Settings", path: "/admin/settings" },
    { name: "Footer Settings", path: "/admin/settings/footer" },
  ];

  const filteredSearch = searchItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-16 flex items-center px-4 lg:px-6 gap-4">
      <button onClick={onMenu} className="lg:hidden text-slate-700 hover:text-indigo-600">
        <Menu className="w-6 h-6" />
      </button>

      <div className="flex-1 max-w-md relative hidden sm:block">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
          placeholder="Search pages..."
          className="w-full pl-10 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
        />

        {/* Search Results Dropdown */}
        {isSearchFocused && searchQuery && (
          <div className="absolute top-full mt-2 left-0 w-full bg-white border border-slate-200 rounded-xl shadow-lg z-50 py-2 max-h-64 overflow-y-auto">
            {filteredSearch.length > 0 ? (
              filteredSearch.map(item => (
                <button
                  key={item.path}
                  onClick={() => { nav(item.path); setSearchQuery(""); setIsSearchFocused(false); }}
                  className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 flex items-center gap-3 transition-colors"
                >
                  <FileText className="w-4 h-4 text-slate-400" />
                  {item.name}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-slate-500 text-center">No results found for "{searchQuery}"</div>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 sm:hidden" />

      <div className="relative">
        <button
          onClick={() => { setOpenNotif(!openNotif); setOpenUser(false); }}
          className="relative p-2 hover:bg-slate-100 rounded-lg transition"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-slate-700" />
          {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />}
        </button>

        {/* Notifications Dropdown */}
        {openNotif && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpenNotif(false)} />
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-20 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center mb-1">
                <h3 className="font-bold text-slate-800 text-sm">Notifications</h3>
                {unreadCount > 0 && <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{unreadCount} New</span>}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length > 0 ? notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => {
                      if (notif.link && notif.link !== "#") {
                        nav(notif.link);
                        setOpenNotif(false);
                      }
                    }}
                    className={`px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer border-l-2 ${notif.unread ? 'border-indigo-500 bg-indigo-50/30' : 'border-transparent'}`}
                  >
                    <div className="flex gap-3">
                      <div className={`mt-0.5 rounded-full p-1 h-fit ${notif.unread ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className={`text-sm ${notif.unread ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>{notif.text}</p>
                        <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="px-4 py-6 text-center text-sm text-slate-500">
                    No recent notifications
                  </div>
                )}
              </div>
              <div className="px-4 py-2 border-t border-slate-100 mt-1">
                <button className="w-full text-center text-sm text-indigo-600 font-semibold hover:text-indigo-700">View all notifications</button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="relative">
        <button onClick={() => { setOpenUser(!openUser); setOpenNotif(false); }} className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-lg transition">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${roleData.color} flex items-center justify-center text-white text-sm font-semibold`}>
            {roleData.initial}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-slate-800 leading-tight">{user.name || roleData.label}</p>
            <p className="text-xs text-slate-500">{user.email || "user@jkkmcas.edu"}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </button>
        {openUser && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpenUser(false)} />
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-20 animate-in fade-in slide-in-from-top-2 duration-150">
              <button onClick={() => { setOpenUser(false); nav("/admin/settings"); }} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <User className="w-4 h-4" /> My Profile
              </button>
              <button onClick={() => { setOpenUser(false); nav("/admin/settings"); }} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <Settings className="w-4 h-4" /> Settings
              </button>
              <div className="border-t border-slate-100 my-1" />
              <button onClick={() => { setOpenUser(false); nav("/admin/login"); }} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
