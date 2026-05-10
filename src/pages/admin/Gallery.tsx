import { useEffect, useState } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { API_BASE_URL, getFullUrl } from "@/config";
import { Plus, Trash2, Upload, X, Save, Image, Film, Edit2, FolderOpen, ArrowLeft, Folder } from "lucide-react";
import { useParams } from "react-router-dom";

const CAT_LABELS: Record<string,string> = {
  facilities: "Facilities",
  activities: "Activities",
  media: "Media Coverage",
  videos: "Videos",
};

export default function GalleryManager() {
  const { category } = useParams();
  const cat = category || "facilities";
  const label = CAT_LABELS[cat] || cat;
  const isVideo = cat === "videos";

  const [folders, setFolders] = useState<any[]>([]);
  const [photos, setPhotos] = useState<any[]>([]);
  const [activeFolder, setActiveFolder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"folder"|"photo">("folder");
  const [editingItem, setEditingItem] = useState<any>(null);
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = user.role === "super_admin";
  const isAdmin = user.role === "admin";
  const isEditor = user.role === "editor";
  const canAdd = isSuperAdmin || isAdmin || isEditor;
  const canEdit = isSuperAdmin || isAdmin || isEditor;
  const canDelete = isSuperAdmin || isAdmin;

  useEffect(() => { setActiveFolder(null); fetchFolders(); }, [cat]);

  const fetchFolders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/campus_gallery_api.php?type=folders&category=${cat}`);
      const data = await res.json();
      setFolders(Array.isArray(data) ? data : []);
    } catch { setFolders([]); }
    setLoading(false);
  };

  const fetchPhotos = async (folderId: number) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/campus_gallery_api.php?type=photos&folder_id=${folderId}`);
      const data = await res.json();
      setPhotos(Array.isArray(data) ? data : []);
    } catch { setPhotos([]); }
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`${API_BASE_URL}/upload.php`, { method: "POST", body: fd });
    const result = await res.json();
    return result.url;
  };

  const handleDeleteFolder = async (id: number) => {
    if (!confirm("Delete this folder and ALL its photos?")) return;
    await fetch(`${API_BASE_URL}/campus_gallery_api.php?type=folders&id=${id}`, { method: "DELETE" });
    fetchFolders();
  };

  const handleDeletePhoto = async (id: number) => {
    if (!confirm("Delete this photo?")) return;
    await fetch(`${API_BASE_URL}/campus_gallery_api.php?type=photos&id=${id}`, { method: "DELETE" });
    if (activeFolder) fetchPhotos(activeFolder.id);
  };

  const handleSave = async (form: any) => {
    if (modalType === "folder") {
      const method = editingItem ? "PUT" : "POST";
      const payload = { ...form, category: cat };
      if (editingItem) payload.id = editingItem.id;
      await fetch(`${API_BASE_URL}/campus_gallery_api.php?type=folders`, {
        method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      fetchFolders();
    } else {
      const method = editingItem ? "PUT" : "POST";
      const payload = { ...form, folder_id: activeFolder.id };
      if (editingItem) payload.id = editingItem.id;
      await fetch(`${API_BASE_URL}/campus_gallery_api.php?type=photos`, {
        method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      fetchPhotos(activeFolder.id);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const openFolderModal = (item?: any) => { setEditingItem(item||null); setModalType("folder"); setIsModalOpen(true); };
  const openPhotoModal = (item?: any) => { setEditingItem(item||null); setModalType("photo"); setIsModalOpen(true); };

  const enterFolder = (folder: any) => { setActiveFolder(folder); fetchPhotos(folder.id); };
  const goBack = () => { setActiveFolder(null); setPhotos([]); };

  // ── FOLDER VIEW ──
  if (!activeFolder) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={`${label} Gallery`}
          subtitle={`Create folders and organize ${label.toLowerCase()} photos.`}
          actions={canEdit && (
            <button onClick={() => openFolderModal()}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all">
              <Plus className="w-4 h-4" /> New Folder
            </button>
          )}
        />

        {loading ? (
          <div className="p-20 text-center text-slate-400">Loading...</div>
        ) : folders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
            <Folder className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            No folders yet. Click "New Folder" to create one.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {folders.map(f => (
              <div key={f.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden group relative cursor-pointer hover:shadow-md transition-all"
                onClick={() => enterFolder(f)}>
                {f.cover_url ? (
                  <img src={getFullUrl(f.cover_url)} alt={f.title} className="w-full aspect-[4/3] object-cover" />
                ) : (
                  <div className="w-full aspect-[4/3] bg-gradient-to-br from-indigo-50 to-slate-100 flex items-center justify-center">
                    <FolderOpen className="w-16 h-16 text-indigo-300" />
                  </div>
                )}
                <div className="p-3">
                  <p className="text-sm font-bold text-slate-800">{f.title}</p>
                  <p className="text-xs text-slate-400">{f.photo_count || 0} photos</p>
                </div>
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition" onClick={e => e.stopPropagation()}>
                  {canEdit && (
                    <button onClick={() => openFolderModal(f)}
                      className="p-1.5 bg-white/90 backdrop-blur rounded-lg text-indigo-500 hover:text-indigo-700">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {canDelete && (
                    <button onClick={() => handleDeleteFolder(f.id)}
                      className="p-1.5 bg-white/90 backdrop-blur rounded-lg text-rose-500 hover:text-rose-700">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {isModalOpen && (
          <FolderModal item={editingItem} onClose={() => { setIsModalOpen(false); setEditingItem(null); }} onSave={handleSave} onUpload={handleUpload} />
        )}
      </div>
    );
  }

  // ── PHOTOS INSIDE FOLDER VIEW ──
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={goBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900">{activeFolder.title}</h1>
          <p className="text-sm text-slate-500">{photos.length} photo(s) in this folder</p>
        </div>
        {canEdit && (
          <button onClick={() => openPhotoModal()}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow hover:bg-indigo-700 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> {isVideo ? "Add Video" : "Add Photo"}
          </button>
        )}
      </div>

      {loading ? (
        <div className="p-20 text-center text-slate-400">Loading...</div>
      ) : photos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center text-slate-400">
          <Image className="w-12 h-12 mx-auto mb-3 text-slate-300" />
          No photos yet. Click "Add Photo" to upload.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map(item => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden group relative">
              {item.image_url ? (
                <img src={getFullUrl(item.image_url)} alt={item.title || "Photo"} className="w-full aspect-square object-cover" />
              ) : item.video_url ? (
                <div className="w-full aspect-square bg-slate-900 flex items-center justify-center">
                  <Film className="w-12 h-12 text-slate-500" />
                </div>
              ) : (
                <div className="w-full aspect-square bg-slate-100 flex items-center justify-center">
                  <Image className="w-12 h-12 text-slate-300" />
                </div>
              )}
              {item.title && <div className="p-3"><p className="text-sm font-medium text-slate-800 truncate">{item.title}</p></div>}
              {canEdit && (
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={() => openPhotoModal(item)}
                    className="p-1.5 bg-white/90 backdrop-blur rounded-lg text-indigo-500 hover:text-indigo-700">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  {canDelete && (
                    <button onClick={() => handleDeletePhoto(item.id)}
                      className="p-1.5 bg-white/90 backdrop-blur rounded-lg text-rose-500 hover:text-rose-700">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <PhotoModal isVideo={isVideo} item={editingItem} onClose={() => { setIsModalOpen(false); setEditingItem(null); }} onSave={handleSave} onUpload={handleUpload} />
      )}
    </div>
  );
}

// ── Folder Modal ──
function FolderModal({ item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState(item || { title: "", cover_url: "", sort_order: 0 });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit Folder" : "New Folder"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Folder Name</label>
            <input value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Environmental Science"
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Cover Image (optional)</label>
            <div className="flex gap-2 items-center">
              {form.cover_url && (
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                  <img src={getFullUrl(form.cover_url)} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <input value={form.cover_url || ''} onChange={e => setForm({...form, cover_url: e.target.value})} placeholder="Upload cover"
                className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              <label className="bg-blue-50 p-2.5 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition shrink-0">
                <Upload className="w-5 h-5 text-blue-600" />
                <input type="file" accept="image/*" className="hidden" onChange={async e => {
                  if (e.target.files?.[0]) { const url = await onUpload(e.target.files[0]); setForm({...form, cover_url: url}); }
                }} />
              </label>
            </div>
          </div>
          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Update Folder" : "Create Folder"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Photo Modal ──
function PhotoModal({ isVideo, item, onClose, onSave, onUpload }: any) {
  const [form, setForm] = useState(item || { title: "", image_url: "", video_url: "", sort_order: 0 });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold">{item ? "Edit" : "Add"} {isVideo ? "Video" : "Photo"}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Title / Caption</label>
            <input value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Lab equipment"
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          {isVideo ? (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-violet-600 uppercase tracking-widest flex items-center gap-1"><Film className="w-3 h-3" /> YouTube URL</label>
              <input value={form.video_url || ''} onChange={e => setForm({...form, video_url: e.target.value})} placeholder="https://youtube.com/watch?v=..."
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            </div>
          ) : (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1"><Image className="w-3 h-3" /> Photo</label>
              <div className="flex gap-2 items-center">
                {form.image_url && (
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                    <img src={getFullUrl(form.image_url)} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <input value={form.image_url || ''} onChange={e => setForm({...form, image_url: e.target.value})} placeholder="Upload"
                  className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                <label className="bg-blue-50 p-2.5 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition shrink-0">
                  <Upload className="w-5 h-5 text-blue-600" />
                  <input type="file" accept="image/*" className="hidden" onChange={async e => {
                    if (e.target.files?.[0]) { const url = await onUpload(e.target.files[0]); setForm({...form, image_url: url}); }
                  }} />
                </label>
              </div>
            </div>
          )}
          <button onClick={() => onSave(form)}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {item ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
