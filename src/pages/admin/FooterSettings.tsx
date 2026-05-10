import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL } from "@/config";
import { Save, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, Shield } from "lucide-react";
import { toast } from "sonner";

export default function FooterSettings() {
  const [form, setForm] = useState<any>({
    address_line1: "", address_line2: "", address_line3: "",
    phone1: "", phone2: "", email1: "", email2: "",
    facebook_url: "", instagram_url: "", youtube_url: "", twitter_url: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 p-8 bg-white rounded-3xl border border-slate-100">
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
          <Shield className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">System Access Restricted</h1>
        <p className="text-slate-500 max-w-sm">Footer and Global Settings are restricted to Super Administrators. Please contact your system head for configuration changes.</p>
      </div>
    );
  }

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/footer_api.php`);
      const data = await res.json();
      if (data) setForm(data);
    } catch { toast.error("Failed to load footer settings"); }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE_URL}/footer_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await res.json();
      if (result.status === "success") {
        toast.success("Footer settings updated successfully!");
      }
    } catch { toast.error("Failed to update settings"); }
    setSaving(false);
  };

  if (loading) return <div className="p-20 text-center text-slate-400">Loading settings...</div>;

  return (
    <div className="max-w-4xl space-y-6 pb-20">
      <PageHeader 
        title="Footer & Contact Settings" 
        subtitle="Manage the college address, contact numbers, and social media links."
      />

      <form onSubmit={handleSave} className="space-y-6">
        {/* ADDRESS */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">
            <MapPin className="w-5 h-5 text-rose-500" /> Campus Address
          </h3>
          <div className="space-y-4">
            <input value={form.address_line1} onChange={e => setForm({...form, address_line1: e.target.value})}
              placeholder="Line 1 (e.g. T.N. Palayam, Gobi (TK))" className="admin-input" />
            <input value={form.address_line2} onChange={e => setForm({...form, address_line2: e.target.value})}
              placeholder="Line 2 (e.g. Erode (DT) - 638 506)" className="admin-input" />
            <input value={form.address_line3} onChange={e => setForm({...form, address_line3: e.target.value})}
              placeholder="Line 3 (e.g. Tamil Nadu, India)" className="admin-input" />
          </div>
        </div>

        {/* CONTACT INFO */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">
              <Phone className="w-5 h-5 text-emerald-500" /> Phone Numbers
            </h3>
            <div className="space-y-4">
              <input value={form.phone1} onChange={e => setForm({...form, phone1: e.target.value})}
                placeholder="Primary Phone" className="admin-input" />
              <input value={form.phone2} onChange={e => setForm({...form, phone2: e.target.value})}
                placeholder="Secondary Phone" className="admin-input" />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">
              <Mail className="w-5 h-5 text-sky-500" /> Email Addresses
            </h3>
            <div className="space-y-4">
              <input value={form.email1} onChange={e => setForm({...form, email1: e.target.value})}
                placeholder="Primary Email" className="admin-input" />
              <input value={form.email2} onChange={e => setForm({...form, email2: e.target.value})}
                placeholder="Secondary Email" className="admin-input" />
            </div>
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Social Media Links</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Facebook className="w-5 h-5 text-[#1877F2]" />
                <input value={form.facebook_url} onChange={e => setForm({...form, facebook_url: e.target.value})}
                  placeholder="Facebook URL" className="admin-input" />
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-[#E4405F]" />
                <input value={form.instagram_url} onChange={e => setForm({...form, instagram_url: e.target.value})}
                  placeholder="Instagram URL" className="admin-input" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Youtube className="w-5 h-5 text-[#FF0000]" />
                <input value={form.youtube_url} onChange={e => setForm({...form, youtube_url: e.target.value})}
                  placeholder="YouTube URL" className="admin-input" />
              </div>
              <div className="flex items-center gap-3">
                <Twitter className="w-5 h-5 text-[#1DA1F2]" />
                <input value={form.twitter_url} onChange={e => setForm({...form, twitter_url: e.target.value})}
                  placeholder="Twitter URL" className="admin-input" />
              </div>
            </div>
          </div>
        </div>

        {isSuperAdmin && (
          <button type="submit" disabled={saving}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50">
            <Save className="w-5 h-5 text-agri-yellow" /> {saving ? "Saving Changes..." : "Save All Settings"}
          </button>
        )}
      </form>
    </div>
  );
}
