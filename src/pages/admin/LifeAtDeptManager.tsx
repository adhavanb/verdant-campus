import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { Save, Camera, ArrowLeft } from "lucide-react";
import { API_BASE_URL } from "@/config";
import { useNavigate } from "react-router-dom";

const departments = [
  { slug: "crop-management", name: "Crop Management" },
  { slug: "crop-improvement", name: "Crop Improvement" },
  { slug: "crop-protection", name: "Crop Protection" },
  { slug: "horticulture", name: "Horticulture" },
  { slug: "social-science", name: "Social Science" },
];

export default function LifeAtDeptManager() {
  const [selectedDept, setSelectedDept] = useState(departments[0].slug);
  const [gallery, setGallery] = useState<any[]>(Array(12).fill({ image_url: "", caption: "" }));
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const canEdit = isSuperAdmin || user.role === "editor";
  const navigate = useNavigate();

  useEffect(() => {
    fetchGallery();
  }, [selectedDept]);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/department_api.php?slug=${selectedDept}`);
      const json = await res.json();
      if (json.status && json.gallery) {
        // Ensure we always have 12 slots
        const newGal = Array(12).fill({ image_url: "", caption: "" });
        json.gallery.forEach((item: any, i: number) => {
          if (i < 12) newGal[i] = item;
        });
        setGallery(newGal);
      } else {
        setGallery(Array(12).fill({ image_url: "", caption: "" }));
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      // Get the current department data
      const res = await fetch(`${API_BASE_URL}/department_api.php?slug=${selectedDept}`);
      const deptData = await res.json();
      
      let deptInfo = deptData.department;
      let subjects = deptData.subjects || [];

      // If department doesn't exist in DB yet, prepare a basic shell
      if (deptData.status === "error" || !deptData.department) {
        deptInfo = {
          name: departments.find(d => d.slug === selectedDept)?.name || selectedDept,
          slug: selectedDept,
          description: "",
          cover_image: "",
          stats: "{}"
        };
      }

      const payload = {
        department: deptInfo,
        subjects: subjects,
        gallery: gallery.map((g, i) => ({ ...g, display_order: i }))
      };

      const saveRes = await fetch(`${API_BASE_URL}/department_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await saveRes.json();
      if (result.status) alert("Gallery and Department updated successfully!");
    } catch (err) {
      alert("Failed to save gallery.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-20 space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <PageHeader 
          title="Life at the Department" 
          subtitle="Manage the 12-image masonry gallery for each department."
          actions={canEdit && (
            <button onClick={handleSave} className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-emerald-700 transition active:scale-95">
              <Save className="w-4 h-4" /> Save Gallery
            </button>
          )}
        />
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Select Department:</label>
        <select 
          className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-sm font-bold text-indigo-600 outline-none focus:ring-2 focus:ring-indigo-100"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          {departments.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="p-20 text-center animate-pulse text-slate-400 font-bold">Loading Gallery...</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {gallery.map((item, i) => (
            <div key={i} className={`space-y-2 p-3 bg-white border rounded-2xl shadow-sm hover:border-indigo-300 transition-all ${
              [0, 2, 5, 7, 11].includes(i) ? "col-span-2 row-span-2 min-h-[300px]" : "col-span-1 min-h-[150px]"
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-300 uppercase">Slot {String(i + 1).padStart(2, '0')}</span>
                <Camera className="w-3 h-3 text-slate-300" />
              </div>
              <UploadBox 
                label="Pick Image" 
                value={item.image_url} 
                onChange={(url) => {
                  const newGal = [...gallery];
                  newGal[i] = { ...newGal[i], image_url: url };
                  setGallery(newGal);
                }} 
              />
              <input 
                placeholder="Short caption..." 
                className="w-full text-[10px] p-2 border rounded-lg bg-slate-50 focus:bg-white outline-none"
                value={item.caption}
                onChange={(e) => {
                  const newGal = [...gallery];
                  newGal[i] = { ...newGal[i], caption: e.target.value };
                  setGallery(newGal);
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
