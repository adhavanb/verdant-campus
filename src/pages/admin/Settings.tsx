import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { API_BASE_URL } from "@/config";
import { Save, User, Settings as SettingsIcon, Shield, Key } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const [loading, setLoading] = useState(true);
  const [savingGeneral, setSavingGeneral] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const [siteSettings, setSiteSettings] = useState({
    site_title: "",
    tagline: "",
    contact_email: "",
    contact_phone: "",
    site_logo: "",
    notification_email: ""
  });

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/settings_api.php?admin_id=${user.id}`);
      const data = await res.json();
      if (data.status === "success") {
        if (data.site_settings) {
          setSiteSettings(data.site_settings);
        }
        if (data.admin_profile) {
          setProfile({
            ...profile,
            name: data.admin_profile.name,
            email: data.admin_profile.email
          });
        }
      }
    } catch (err) {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveGeneral = async () => {
    setSavingGeneral(true);
    try {
      const res = await fetch(`${API_BASE_URL}/settings_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteSettings)
      });
      const data = await res.json();
      if (data.status === "success") {
        toast.success("General settings saved successfully");
      } else {
        toast.error(data.message || "Failed to save settings");
      }
    } catch (err) {
      toast.error("Network error while saving");
    } finally {
      setSavingGeneral(false);
    }
  };

  const handleSaveProfile = async () => {
    if (profile.password && profile.password !== profile.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setSavingProfile(true);
    try {
      const res = await fetch(`${API_BASE_URL}/settings_api.php`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: user.id,
          name: profile.name,
          email: profile.email,
          password: profile.password
        })
      });
      const data = await res.json();
      if (data.status === "success") {
        toast.success("Profile updated successfully");
        // Update local session if name/email changed
        const updatedUser = { ...user, name: profile.name, email: profile.email };
        sessionStorage.setItem("admin_user", JSON.stringify(updatedUser));
        setProfile({ ...profile, password: "", confirmPassword: "" });
      } else {
        toast.error(data.message || "Failed to update profile");
      }
    } catch (err) {
      toast.error("Network error while updating profile");
    } finally {
      setSavingProfile(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-center text-slate-400 font-bold animate-pulse">Initializing settings...</div>;
  }

  return (
    <div className="space-y-8 pb-20">
      <PageHeader 
        title="Settings" 
        subtitle="Manage your global website configurations and administrative profile." 
      />
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
            <SettingsIcon className="w-32 h-32" />
          </div>
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-sm">General Configuration</h3>
          </div>

          <div className="space-y-5">
            <Field 
              label="Site title" 
              value={siteSettings.site_title} 
              onChange={(v) => setSiteSettings({...siteSettings, site_title: v})}
              placeholder="e.g. JKKMCAS"
              disabled={!isSuperAdmin}
            />
            <Field 
              label="Tagline" 
              value={siteSettings.tagline} 
              onChange={(v) => setSiteSettings({...siteSettings, tagline: v})}
              placeholder="e.g. Cultivating tomorrow's leaders"
              disabled={!isSuperAdmin}
            />
            <div className="grid md:grid-cols-2 gap-4">
              <Field 
                label="Contact Email" 
                value={siteSettings.contact_email} 
                onChange={(v) => setSiteSettings({...siteSettings, contact_email: v})}
                placeholder="info@jkkmcas.edu"
                disabled={!isSuperAdmin}
              />
              <Field 
                label="Contact Phone" 
                value={siteSettings.contact_phone} 
                onChange={(v) => setSiteSettings({...siteSettings, contact_phone: v})}
                placeholder="+91 ..."
                disabled={!isSuperAdmin}
              />
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Field 
                label="Notification Recipient Email (For Contact/Admission/Feedback)" 
                value={siteSettings.notification_email} 
                onChange={(v) => setSiteSettings({...siteSettings, notification_email: v})}
                placeholder="adhavanbalakrishnan03@gmail.com"
                disabled={!isSuperAdmin}
              />
              <p className="text-[10px] text-slate-400 mt-1 italic">This email will receive all automated form notifications from the website.</p>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Site Logo</label>
              {isSuperAdmin ? (
                <UploadBox 
                  value={siteSettings.site_logo} 
                  onChange={(url) => setSiteSettings({...siteSettings, site_logo: url})}
                  label="Choose a premium logo"
                />
              ) : (
                <div className="p-4 border border-slate-100 rounded-xl bg-slate-50 text-xs text-slate-400 italic">
                  Logo can only be changed by Super Admin
                </div>
              )}
            </div>
          </div>

          {isSuperAdmin && (
            <div className="flex justify-end pt-6">
              <button 
                onClick={handleSaveGeneral}
                disabled={savingGeneral}
                className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50"
              >
                <Save className="w-5 h-5" /> {savingGeneral ? "Saving..." : "Save General Settings"}
              </button>
            </div>
          )}
        </div>

        {/* Profile Settings */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
            <User className="w-32 h-32" />
          </div>

          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-sm">Administrative Profile</h3>
          </div>

          <div className="space-y-5">
            <Field 
              label="Full Display Name" 
              value={profile.name} 
              onChange={(v) => setProfile({...profile, name: v})}
            />
            <Field 
              label="Login Email" 
              value={profile.email} 
              onChange={(v) => setProfile({...profile, email: v})}
              type="email"
            />
            
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Key className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Change Password (Optional)</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Field 
                  label="New Password" 
                  value={profile.password} 
                  onChange={(v) => setProfile({...profile, password: v})}
                  type="password"
                  placeholder="••••••••"
                />
                <Field 
                  label="Confirm Password" 
                  value={profile.confirmPassword} 
                  onChange={(v) => setProfile({...profile, confirmPassword: v})}
                  type="password"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-6">
            <button 
              onClick={handleSaveProfile}
              disabled={savingProfile}
              className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:bg-emerald-700 active:scale-95 transition-all disabled:opacity-50"
            >
              <Save className="w-5 h-5" /> {savingProfile ? "Updating..." : "Update Profile Info"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", disabled = false }: any) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{label}</label>
      <input 
        type={type}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50/30 transition-all font-medium text-slate-700 disabled:opacity-60 disabled:cursor-not-allowed"
      />
    </div>
  );
}
