import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { Plus, Trash2, Save, Trophy, Users, Shield } from "lucide-react";
import { API_BASE_URL } from "@/config";

export default function CoCurricularManager() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const canEdit = isSuperAdmin || user.role === "editor";

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/cocurricular_api.php`);
      const result = await res.json();
      if (result.status) {
        if (result.data.length === 0) {
          // Pre-fill with the FULL content provided by the user
          setItems([
            { 
              category: "NCC", 
              title: "National Cadet Corps (NCC)", 
              description: "The National Cadet Corps is the youth wing of Armed Forces. It is a Tri-Services Organization, comprising the Army, Navy and Air Wing, engaged in grooming the youth of the country into disciplined and patriotic citizens. \n\nJKKMCAS NCC Unit: The NCC Unit of JKKMCAS, TN Palayam, consists of 15 cadets. The cadets are trained as per the scheduled programmes.", 
              image_url: "" 
            },
            { 
              category: "NSS", 
              title: "National Service Scheme (NSS)", 
              description: "JKKMCAS NSS Cell aims at developing a sense of social and civic responsibility. \n\nMotto: 'Not Me but You'. \n\nEvents: NSS camps in nearby villages, Campus cleaning, Blood donation camps, One student-one tree programme, Parthenium eradication Awareness Rally.", 
              image_url: "" 
            },
            { 
              category: "Sports", 
              title: "Sports & Athletics", 
              description: "Inter-college tournaments in cricket, volleyball, kabaddi and athletics. Promoting physical fitness and sportsmanship among every student.", 
              image_url: "" 
            },
            { 
              category: "Clubs", 
              title: "Cultural Club", 
              description: "Music, dance and drama performances during campus festivals and events.", 
              image_url: "" 
            },
            { 
              category: "Clubs", 
              title: "Literary Club", 
              description: "Debates, quizzes, essay writing and public speaking events to enhance communication skills.", 
              image_url: "" 
            },
            { 
              category: "Clubs", 
              title: "Arts & Crafts", 
              description: "Photography, painting and creative expression workshops for budding artists.", 
              image_url: "" 
            },
            { 
              category: "Clubs", 
              title: "Eco Club", 
              description: "Environment awareness drives, tree planting and sustainability projects for a greener campus.", 
              image_url: "" 
            }
          ]);
        } else {
          setItems(result.data);
        }
      } else {
        setError(result.message);
      }
    } catch (err) { 
      setError("Failed to connect to API. Please ensure cocurricular_api.php exists in XAMPP."); 
    }
    setLoading(false);
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/cocurricular_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items })
      });
      const result = await res.json();
      if (result.status) alert("Saved successfully!");
    } catch (err) { alert("Save failed."); }
  };

  const addItem = () => {
    setItems([...items, { category: "Sports", title: "New Activity", description: "", image_url: "" }]);
  };

  if (loading) return <div className="p-10 text-center font-bold text-slate-400">Loading...</div>;

  return (
    <div className="space-y-6 pb-20">
      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-600 p-4 rounded-xl text-sm font-bold">
          Database Error: {error}
          <p className="text-[10px] mt-1 opacity-70 italic font-normal">Please make sure you have created the 'co_curricular' table in phpMyAdmin.</p>
        </div>
      )}
      <PageHeader 
        title="Co-curricular Management" 
        subtitle="Manage NCC, NSS, Sports and other student activities."
        actions={canEdit && (
          <div className="flex gap-3">
            <button onClick={addItem} className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-100 transition">
              <Plus className="w-4 h-4" /> Add Activity
            </button>
            <button onClick={handleSave} className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-emerald-700 transition">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        )}
      />

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative group">
            {isSuperAdmin && (
              <button 
                onClick={() => setItems(items.filter((_, i) => i !== idx))}
                className="absolute top-4 right-4 p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <div className="flex items-center gap-3 mb-6 text-indigo-600 font-black text-[10px] uppercase tracking-widest">
              {item.category === 'NCC' ? <Shield className="w-4 h-4" /> : item.category === 'Sports' ? <Trophy className="w-4 h-4" /> : <Users className="w-4 h-4" />}
              {item.category} Activity
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Type / Category</label>
                  <select 
                    value={item.category} 
                    onChange={e => {
                      const newItems = [...items];
                      newItems[idx].category = e.target.value;
                      setItems(newItems);
                    }}
                    className="w-full p-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-indigo-100 outline-none"
                  >
                    <option value="NCC">NCC</option>
                    <option value="NSS">NSS</option>
                    <option value="Sports">Sports</option>
                    <option value="YRC">YRC</option>
                    <option value="Clubs">Clubs</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Image Banner</label>
                  <UploadBox value={item.image_url} onChange={url => {
                    const newItems = [...items];
                    newItems[idx].image_url = url;
                    setItems(newItems);
                  }} />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Activity Title</label>
                <input 
                  className="w-full p-2.5 border rounded-lg text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none" 
                  value={item.title} 
                  onChange={e => {
                    const newItems = [...items];
                    newItems[idx].title = e.target.value;
                    setItems(newItems);
                  }}
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Description / Report</label>
                <textarea 
                  rows={4}
                  className="w-full p-2.5 border rounded-lg text-sm leading-relaxed focus:ring-2 focus:ring-indigo-100 outline-none" 
                  value={item.description} 
                  onChange={e => {
                    const newItems = [...items];
                    newItems[idx].description = e.target.value;
                    setItems(newItems);
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
