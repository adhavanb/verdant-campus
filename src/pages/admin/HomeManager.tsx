import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Edit2, Trash2, Megaphone, Building2, BookOpen, Save, X, Image as ImageIcon, Briefcase, GraduationCap, ShieldCheck, Upload, Bell, Users } from "lucide-react";

export default function HomeManager() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("welcome"); 
  
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(`${API_BASE_URL}/home_api.php`);
    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, {
      method: "POST",
      body: formData
    });
    const result = await res.json();
    return result.url;
  };

  const handleSaveWelcome = async () => {
    await fetch(`${API_BASE_URL}/home_api.php?action=welcome`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data.welcome)
    });
    alert("Welcome section updated!");
  };

  const handleDelete = async (type: string, id: number) => {
    if (window.confirm("Delete this item?")) {
      await fetch(`${API_BASE_URL}/home_api.php?action=${type}&id=${id}`, { 
        method: "DELETE" 
      });
      fetchData();
    }
  };

  const handleSaveModal = async (formData: any) => {
    const method = editingItem ? "PUT" : "POST";
    const url = `${API_BASE_URL}/home_api.php?action=${activeTab}`;
      
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingItem ? { ...formData, id: editingItem.id } : formData)
    });
    const result = await res.json();
    if (result.status === "error") {
      alert("Error: " + result.message);
    } else {
      setIsModalOpen(false);
      fetchData();
    }
  };

  const bulkInsertNews = async () => {
    if (!window.confirm("This will insert the 4 latest news/events into the database. Continue?")) return;
    
    const newsToInsert = [
      {
        type: "Event",
        date: "01 Apr 2026",
        title: "B.Sc. (Hons.) Horticulture Affiliated to TNAU, CBE",
        summary: "Approval Order from TNAU, Coimbatore.",
        image_url: "/news and event/icar_accredited_order.jpg",
        pdf_url: "/news and event/icar_accredited_order.jpg"
      },
      {
        type: "Event",
        date: "16 Mar 2026",
        title: "2 Days Career Guidance Programme",
        summary: "Two days comprehensive career guidance programme for agricultural students.",
        image_url: "/news and event/cg-prog_16_17.3.26.JPG",
        external_link: "https://www.jkkmcas.org/events/72-career-guidance-programme"
      },
      {
        type: "Event",
        date: "02 Mar 2026",
        title: "RAWE EXHIBITION 2026",
        summary: "Rural Agricultural Work Experience exhibition showcasing student innovations.",
        image_url: "/news and event/rawe_exp_2026.jpeg",
        external_link: "https://www.jkkmcas.org/events/71-rawe-exhibition-2026"
      },
      {
        type: "Event",
        date: "06 Jan 2026",
        title: "College Virtual Tour",
        summary: "Click here to Watch our college campus virtually.",
        image_url: "/news and event/2graduation_inv.JPG",
        external_link: "https://www.youtube.com/watch?v=x2IMZFqlA2g"
      }
    ];

    for (const news of newsToInsert) {
      await fetch(`${API_BASE_URL}/home_api.php?action=news`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(news)
      });
    }
    alert("News items inserted successfully!");
    fetchData();
  };

  if (loading) return <div className="p-10 text-center">Loading Home Manager...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Home Page Management" 
        subtitle="Full control over your landing page content and media."
      />

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 no-scrollbar">
        <TabButton active={activeTab === 'welcome'} onClick={() => setActiveTab('welcome')} icon={Megaphone} label="Welcome" />
        <TabButton active={activeTab === 'news'} onClick={() => setActiveTab('news')} icon={BookOpen} label="News" />
        <TabButton active={activeTab === 'infra'} onClick={() => setActiveTab('infra')} icon={Building2} label="Infra" />
        <TabButton active={activeTab === 'career'} onClick={() => setActiveTab('career')} icon={Briefcase} label="Career Scope" />
        <TabButton active={activeTab === 'depts'} onClick={() => setActiveTab('depts')} icon={GraduationCap} label="Departments" />
        <TabButton active={activeTab === 'notice'} onClick={() => setActiveTab('notice')} icon={Bell} label="Notice" />
      </div>

      {/* Welcome Editor */}
      {activeTab === 'welcome' && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <InputField label="Title" value={data.welcome.title} onChange={v => setData({...data, welcome: {...data.welcome, title: v}})} />
            <InputField label="Subtitle" value={data.welcome.subtitle} onChange={v => setData({...data, welcome: {...data.welcome, subtitle: v}})} />
          </div>
          <TextAreaField label="Paragraph 1" value={data.welcome.content1} onChange={v => setData({...data, welcome: {...data.welcome, content1: v}})} />
          <TextAreaField label="Paragraph 2" value={data.welcome.content2} onChange={v => setData({...data, welcome: {...data.welcome, content2: v}})} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InputField label="Main Image (Back)" value={data.welcome.image_url} onChange={v => setData({...data, welcome: {...data.welcome, image_url: v}})} onUpload={handleUpload} />
            <InputField label="Floating Image 1" value={data.welcome.image_url2} onChange={v => setData({...data, welcome: {...data.welcome, image_url2: v}})} onUpload={handleUpload} />
            <InputField label="Floating Image 2" value={data.welcome.image_url3} onChange={v => setData({...data, welcome: {...data.welcome, image_url3: v}})} onUpload={handleUpload} />
          </div>
          
          <div className="flex justify-end pt-4">
            {canEdit && (
              <button onClick={handleSaveWelcome} className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2">
                <Save className="w-4 h-4" /> Save Welcome Section
              </button>
            )}
          </div>
        </div>
      )}
      {/* Notice Editor */}
      {activeTab === 'notice' && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Popup Notification Settings</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">{data.notice?.enabled == 1 ? 'Enabled' : 'Disabled'}</span>
              <button 
                onClick={() => setData({...data, notice: {...data.notice, enabled: data.notice?.enabled == 1 ? 0 : 1}})}
                className={`w-12 h-6 rounded-full transition-colors relative ${data.notice?.enabled == 1 ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${data.notice?.enabled == 1 ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
          <InputField label="Notice Image URL" value={data.notice?.image_url} onChange={(v:any) => setData({...data, notice: {...data.notice, image_url: v}})} onUpload={handleUpload} />
          
          <div className="flex justify-end pt-4">
            {canEdit && (
              <button 
                onClick={async () => {
                  await fetch(`${API_BASE_URL}/home_api.php?action=notice`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data.notice)
                  });
                  alert("Notice updated!");
                }}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Notice Settings
              </button>
            )}
          </div>
        </div>
      )}

      {/* List Views */}
      {['news', 'infra', 'depts', 'career'].includes(activeTab) && (
        <div className="space-y-4">
          <div className="flex justify-end gap-3">
            {activeTab === 'news' && canEdit && (
              <button onClick={bulkInsertNews} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                <Bell className="w-4 h-4" /> Bulk Import Latest News
              </button>
            )}
            {canEdit && (
              <button onClick={() => {setEditingItem(null); setIsModalOpen(true);}} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add New
              </button>
            )}
          </div>
          <div className="grid gap-3">
            {data[activeTab]?.map((item: any) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  {(item.image_url || item.image || item.cover_image) ? (
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                      <img src={getFullUrl(item.image_url || item.image || item.cover_image)} alt="" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                      <ImageIcon className="w-6 h-6 text-slate-300" />
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-slate-800">{item.title || item.name}</h4>
                    <p className="text-xs text-slate-400 capitalize">{activeTab} • ID: {item.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {canEdit && (
                    <button onClick={() => {setEditingItem(item); setIsModalOpen(true);}} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button onClick={() => handleDelete(activeTab, item.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isModalOpen && (
        <HomeModal 
          type={activeTab} 
          item={editingItem} 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSaveModal}
          onUpload={handleUpload}
        />
      )}
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${active ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
    >
      <Icon className="w-4 h-4" /> {label}
    </button>
  );
}

function InputField({ label, value, onChange, onUpload }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <div className="flex gap-2">
        {onUpload && value && (
          <div className="w-10 h-10 shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
            <img src={getFullUrl(value)} className="w-full h-full object-cover" alt="" />
          </div>
        )}
        <input value={value || ''} onChange={e => onChange(e.target.value)} className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
        {onUpload && (
          <label className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-200 transition">
            <Upload className="w-5 h-5 text-slate-600" />
            <input type="file" className="hidden" onChange={async e => {
              if (e.target.files?.[0]) {
                const url = await onUpload(e.target.files[0]);
                onChange(url);
              }
            }} />
          </label>
        )}
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <textarea rows={4} value={value} onChange={e => onChange(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  );
}

function HomeModal({ type, item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState(item || { title: "", name: "", summary: "", description: "", type: "News", date: "", icon: "target", image_url: "", cover_image: "", slug: "" });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? 'Edit' : 'Add New'}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {(type === 'news' || type === 'depts' || type === 'career' || type === 'infra' || type === 'centers') && <InputField label="Title / Name" value={form.title || form.name} onChange={(v:any) => setForm({...form, title: v, name: v})} />}
          
          {type === 'depts' && (
             <InputField label="Slug (unique-id)" value={form.slug} onChange={(v:any) => setForm({...form, slug: v})} />
          )}

          {type === 'news' && (
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Type" value={form.type} onChange={(v:any) => setForm({...form, type: v})} />
              <InputField label="Date" value={form.date} onChange={(v:any) => setForm({...form, date: v})} />
            </div>
          )}

          {(type === 'news' || type === 'depts') && <TextAreaField label="Summary / Short Text" value={form.summary || form.description} onChange={(v:any) => setForm({...form, summary: v, description: v})} />}
          
          {type === 'news' && (
            <>
              <TextAreaField label="Full Article Content" value={form.content} onChange={(v:any) => setForm({...form, content: v})} />
              <InputField label="External Link (Optional)" value={form.external_link} onChange={(v:any) => setForm({...form, external_link: v})} />
              <InputField label="PDF Attachment / Document" value={form.pdf_url} onChange={(v:any) => setForm({...form, pdf_url: v})} onUpload={onUpload} />
            </>
          )}

          {(type === 'infra') && <TextAreaField label="Description" value={form.description} onChange={(v:any) => setForm({...form, description: v})} />}
          {(type === 'infra') && <InputField label="Icon Name" value={form.icon} onChange={(v:any) => setForm({...form, icon: v})} />}
          
          {(type === 'centers' || type === 'depts') && <InputField label="Page Link" value={form.link || form.slug} onChange={(v:any) => setForm({...form, link: v, slug: v})} />}
          
          <InputField label="Image Upload / URL" value={form.image_url || form.cover_image} onChange={(v:any) => setForm({...form, image_url: v, cover_image: v})} onUpload={onUpload} />
          
          <button onClick={() => onSave(form)} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95">
            {item ? 'Save Changes' : 'Confirm & Create'}
          </button>
        </div>
      </div>
    </div>
  );
}
