import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL } from "@/config";
import { 
  Loader2, 
  Trash2, 
  Mail, 
  Phone, 
  Calendar, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  User, 
  MapPin, 
  GraduationCap, 
  School,
  ArrowUpDown,
  Download
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdmissionAdmin() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
  
  // RBAC
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const canEdit = isSuperAdmin || isAdmin;
  const canDelete = isSuperAdmin;

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/admission_api.php?t=${Date.now()}`);
      const result = await res.json();
      if (result.status) {
        setEnquiries(result.data);
      }
    } catch (err) {
      console.error("Failed to fetch enquiries:", err);
    }
    setLoading(false);
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/admission_api.php`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      const result = await res.json();
      if (result.status) {
        setEnquiries(enquiries.map(e => e.id === id ? { ...e, status } : e));
        if (selectedEnquiry?.id === id) setSelectedEnquiry({ ...selectedEnquiry, status });
      }
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const deleteEnquiry = async (id: number) => {
    if (!confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/admission_api.php?id=${id}`, {
        method: "DELETE"
      });
      const result = await res.json();
      if (result.status) {
        setEnquiries(enquiries.filter(e => e.id !== id));
        if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      }
    } catch (err) {
      alert("Failed to delete enquiry");
    }
  };

  const filtered = enquiries.filter(e => {
    const matchesSearch = 
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.student_mobile.includes(searchTerm);
    const matchesFilter = filterStatus === "all" || e.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const exportCSV = () => {
    if (filtered.length === 0) return;
    const headers = Object.keys(filtered[0]).join(",");
    const rows = filtered.map(row => 
      Object.values(row).map(val => `"${val}"`).join(",")
    ).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `admissions_enquiries_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <PageHeader 
          title="Admissions Hub" 
          subtitle="Review and manage student admission enquiries for 2026-27."
        />
        <button 
          onClick={exportCSV}
          className="flex items-center gap-2 bg-agri-leaf/10 text-agri-leaf px-6 py-3 rounded-2xl font-bold text-sm hover:bg-agri-leaf hover:text-white transition-all shadow-sm shrink-0"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard 
          icon={User} 
          label="Total Enquiries" 
          value={enquiries.length} 
          color="blue" 
        />
        <StatCard 
          icon={Clock} 
          label="Pending Review" 
          value={enquiries.filter(e => e.status === 'Pending').length} 
          color="amber" 
        />
        <StatCard 
          icon={CheckCircle2} 
          label="Contacted" 
          value={enquiries.filter(e => e.status === 'Contacted').length} 
          color="emerald" 
        />
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between bg-slate-50/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              className="w-full pl-11 pr-6 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:border-agri-soft focus:ring-4 focus:ring-agri-soft/10 transition-all text-sm"
              placeholder="Search by name, email or mobile..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <select 
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-6 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:border-agri-soft transition-all text-sm font-bold text-slate-600 appearance-none min-w-[160px]"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Contacted">Contacted</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Details</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Academic Info</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <Loader2 className="w-10 h-10 animate-spin text-agri-primary mx-auto mb-4 opacity-20" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Fetching Enquiries...</p>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400">
                    No enquiries found matching your search.
                  </td>
                </tr>
              ) : (
                filtered.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-agri-soft/20 flex items-center justify-center text-agri-leaf font-bold shrink-0">
                          {e.name[0]}
                        </div>
                        <div>
                          <h4 className="font-bold text-agri-deep text-sm">{e.name}</h4>
                          <p className="text-[10px] text-slate-400 font-medium">{new Date(e.created_at).toLocaleDateString()} at {new Date(e.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                        <Phone className="w-3 h-3 text-agri-leaf" /> {e.student_mobile}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                        <Mail className="w-3 h-3" /> {e.email}
                      </div>
                    </td>
                    <td className="px-8 py-6 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-agri-deep">
                        <GraduationCap className="w-3.5 h-3.5" /> {e.hsc_group}
                      </div>
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-agri-soft/30 text-agri-leaf text-[10px] font-black">
                        {e.hsc_marks} / 600
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <button 
                        onClick={() => updateStatus(e.id, e.status === 'Pending' ? 'Contacted' : 'Pending')}
                        className={cn(
                          "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                          e.status === 'Pending' 
                            ? "bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white" 
                            : "bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white"
                        )}
                      >
                        {e.status}
                      </button>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => setSelectedEnquiry(e)}
                          className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-agri-soft hover:text-agri-leaf transition-all"
                        >
                          <Search className="w-4 h-4" />
                        </button>
                        {canDelete && (
                          <button 
                            onClick={() => deleteEnquiry(e.id)}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 text-slate-400 hover:bg-red-500 hover:text-white transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/40 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-[2rem] bg-agri-soft flex items-center justify-center text-2xl text-agri-leaf font-black">
                  {selectedEnquiry.name[0]}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-agri-deep tracking-tight">{selectedEnquiry.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-2 h-2 rounded-full animate-pulse",
                      selectedEnquiry.status === 'Pending' ? "bg-amber-400" : "bg-emerald-400"
                    )} />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{selectedEnquiry.status} Enquiry</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedEnquiry(null)}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 hover:bg-slate-100 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-10 grid md:grid-cols-2 gap-10 max-h-[65vh] overflow-y-auto custom-scrollbar">
              <div className="space-y-8">
                <div className="pb-4 border-b border-slate-100">
                  <h4 className="text-xs font-black text-slate-300 uppercase tracking-[0.2em] mb-6">Personal Details</h4>
                  <div className="space-y-6">
                    <DetailItem icon={Calendar} label="Date of Birth" value={selectedEnquiry.dob} />
                    <DetailItem icon={User} label="Gender" value={selectedEnquiry.gender} />
                    <DetailItem icon={Mail} label="Email Address" value={selectedEnquiry.email} />
                    <DetailItem icon={Phone} label="Student Mobile" value={selectedEnquiry.student_mobile} />
                    <DetailItem icon={MapPin} label="Full Address" value={selectedEnquiry.address} block />
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="pb-4 border-b border-slate-100">
                  <h4 className="text-xs font-black text-slate-300 uppercase tracking-[0.2em] mb-6">Parent & Academic</h4>
                  <div className="space-y-6">
                    <DetailItem icon={User} label="Father's Name" value={selectedEnquiry.father_name} />
                    <DetailItem icon={Phone} label="Parent Contact" value={selectedEnquiry.parent_mobile} />
                    <DetailItem icon={School} label="School Name" value={selectedEnquiry.school_name} />
                    <DetailItem icon={GraduationCap} label="HSC Group Studied" value={selectedEnquiry.hsc_group} />
                    <DetailItem icon={CheckCircle2} label="HSC Marks (out of 600)" value={selectedEnquiry.hsc_marks} />
                    <DetailItem icon={ArrowUpDown} label="TNAU Registration" value={selectedEnquiry.tnau_reg} />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-50 flex items-center justify-between">
              {canDelete && (
                <button 
                  onClick={() => deleteEnquiry(selectedEnquiry.id)}
                  className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Permanently Delete
                </button>
              )}
              <button 
                onClick={() => updateStatus(selectedEnquiry.id, selectedEnquiry.status === 'Pending' ? 'Contacted' : 'Pending')}
                className={cn(
                  "px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg",
                  selectedEnquiry.status === 'Pending' 
                    ? "bg-agri-primary text-white shadow-agri-primary/20 hover:bg-agri-deep" 
                    : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                )}
              >
                {selectedEnquiry.status === 'Pending' ? "Mark as Contacted" : "Revert to Pending"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 flex items-center gap-6">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", colors[color])}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <h4 className="text-2xl font-black text-agri-deep">{value}</h4>
      </div>
    </div>
  );
}

function DetailItem({ icon: Icon, label, value, block }: any) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <p className={cn("text-sm font-bold text-agri-deep leading-relaxed", block && "text-slate-500 font-medium")}>{value}</p>
      </div>
    </div>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
