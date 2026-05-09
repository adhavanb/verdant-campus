import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import PageHeader from "@/components/admin/PageHeader";
import { Save, ArrowLeft, Loader2, Plus, Trash2, GripVertical, Sparkles, CheckCircle, LayoutDashboard } from "lucide-react";
import { API_BASE_URL } from "@/config";
import { cn } from "@/lib/utils";

export default function GenericPage() {
  const { section } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  
  const [data, setData] = useState({ title: "", content: "" });
  const [sections, setSections] = useState<{ title: string; body: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  const pageKey = section || (pathname.includes("/admin/home") ? "home" : "page");

  useEffect(() => {
    fetchData();
  }, [pageKey]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/academic_api.php?page=${pageKey}`);
      const result = await res.json();
      if (result.status && result.data) {
        setData({ title: result.data.title, content: result.data.content });
        try {
          const parsed = JSON.parse(result.data.content);
          if (Array.isArray(parsed)) setSections(parsed);
          else setSections([{ title: "", body: result.data.content }]);
        } catch {
          setSections([{ title: "", body: result.data.content }]);
        }
      } else {
        setData({ title: pageKey.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), content: "" });
        setSections([{ title: "", body: "" }]);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE_URL}/academic_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: pageKey,
          title: data.title,
          content: JSON.stringify(sections)
        })
      });
      const result = await res.json();
      if (result.status) {
        setShowSaved(true);
        setTimeout(() => setShowSaved(false), 3000);
      }
    } catch (err) {
      alert("Failed to save changes.");
    }
    setSaving(false);
  };

  const addSection = () => setSections([...sections, { title: "", body: "" }]);
  const removeSection = (index: number) => setSections(sections.filter((_, i) => i !== index));
  const updateSection = (index: number, field: "title" | "body", value: string) => {
    const newSections = [...sections];
    newSections[index][field] = value;
    setSections(newSections);
  };

  if (loading) return (
    <div className="p-24 text-center">
      <div className="relative inline-block">
        <Loader2 className="w-12 h-12 animate-spin text-agri-green mx-auto mb-4 opacity-20" />
        <Sparkles className="w-6 h-6 text-agri-green absolute top-0 right-0 animate-pulse" />
      </div>
      <p className="text-slate-400 font-bold tracking-[0.2em] uppercase text-[10px]">Preparing Editor</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-32">
      <div className="flex items-center justify-between sticky top-0 z-20 bg-slate-50/80 backdrop-blur-md py-4 -mx-4 px-4 rounded-b-3xl border-b border-slate-200/50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-full transition-all border border-transparent hover:border-slate-200 shadow-sm">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-xl font-black text-agri-deep tracking-tight">{data.title}</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-agri-green animate-pulse" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Editing Mode • No-Code Editor</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {showSaved && (
            <div className="flex items-center gap-2 px-4 py-2 bg-agri-green/10 text-agri-green rounded-full text-xs font-bold animate-in fade-in slide-in-from-right-4">
              <CheckCircle className="w-4 h-4" /> Changes Saved
            </div>
          )}
          <button 
            onClick={handleSave}
            disabled={saving}
            className="bg-agri-green text-white px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-2xl shadow-agri-green/30 hover:bg-agri-deep transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? "Saving..." : "Push Updates"}
          </button>
        </div>
      </div>

      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* PAGE SETTINGS */}
        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-agri-soft/30 flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-agri-green" />
            </div>
            <h2 className="text-lg font-bold text-agri-deep">Page Configuration</h2>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Main Heading</label>
            <input 
              className="w-full px-6 py-5 bg-slate-50 border-2 border-transparent rounded-2xl text-2xl font-black text-agri-deep focus:bg-white focus:border-agri-soft outline-none transition-all placeholder:text-slate-300" 
              value={data.title} 
              onChange={e => setData({...data, title: e.target.value})}
              placeholder="The big title at the top of the page..."
            />
          </div>
        </div>

        {/* CONTENT BLOCKS */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-4">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Content Blocks</h3>
            <span className="text-[10px] font-bold text-agri-leaf bg-agri-soft/20 px-3 py-1 rounded-full uppercase tracking-widest">{sections.length} Blocks</span>
          </div>
          
          <div className="space-y-4">
            {sections.map((s, i) => (
              <div key={i} className="group relative bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/30 hover:border-agri-soft transition-all duration-300">
                <div className="flex items-start gap-6">
                  <div className="mt-2 flex flex-col gap-1 text-slate-200 group-hover:text-agri-soft transition-colors cursor-grab active:cursor-grabbing">
                    <GripVertical className="w-6 h-6" />
                  </div>
                  <div className="flex-1 space-y-6">
                    <input 
                      className="w-full bg-transparent text-xl font-bold text-agri-deep placeholder:text-slate-200 outline-none focus:placeholder:opacity-0 transition-all"
                      placeholder="Block Heading (Optional)"
                      value={s.title}
                      onChange={e => updateSection(i, "title", e.target.value)}
                    />
                    <textarea 
                      rows={4}
                      className="w-full bg-transparent text-slate-500 font-medium leading-relaxed placeholder:text-slate-200 outline-none resize-none focus:placeholder:opacity-0 transition-all border-l-4 border-slate-50 pl-6 focus:border-agri-soft"
                      placeholder="Share your story or information here..."
                      value={s.body}
                      onChange={e => updateSection(i, "body", e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => removeSection(i)}
                    className="p-3 text-slate-200 hover:text-white hover:bg-rose-500 rounded-2xl transition-all shadow-sm active:scale-90"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            <button 
              onClick={addSection}
              className="w-full py-10 border-4 border-dashed border-slate-100 rounded-[2.5rem] text-slate-300 font-black uppercase tracking-[0.3em] text-xs flex flex-col items-center justify-center gap-4 hover:border-agri-soft hover:text-agri-leaf hover:bg-white hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-agri-soft group-hover:scale-110 group-hover:rotate-90 transition-all duration-500 shadow-sm">
                <Plus className="w-6 h-6" />
              </div>
              Create New Block
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-agri-deep to-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Sparkles className="w-32 h-32" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-agri-yellow mb-2">Editor Pro-Tip</div>
            <h4 className="text-2xl font-black tracking-tight">Eco-Friendly Content Management</h4>
            <p className="text-white/60 text-sm leading-relaxed max-w-xl">
              You're currently using a zero-code editor. Every block you create is automatically optimized for 
              all devices. Just type your message and let us handle the rest!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, placeholder, textarea, defaultValue }: { label: string; placeholder?: string; textarea?: boolean; defaultValue?: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-700 mb-1 block">{label}</label>
      {textarea ? (
        <textarea rows={4} placeholder={placeholder} defaultValue={defaultValue} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
      ) : (
        <input placeholder={placeholder} defaultValue={defaultValue} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
      )}
    </div>
  );
}
