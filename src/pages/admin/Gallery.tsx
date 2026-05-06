import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { galleryItems } from "@/data/adminMock";
import { Trash2 } from "lucide-react";
import { useParams } from "react-router-dom";

export default function Gallery() {
  const { category } = useParams();
  const title = category ? `${category[0].toUpperCase() + category.slice(1)} Gallery` : "Campus Gallery";

  return (
    <div>
      <PageHeader title={title} subtitle="Upload and manage photos for this gallery section." />
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-2"><UploadBox label="Upload new photo" /></div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-900 text-sm mb-2">Tip</h3>
          <p className="text-xs text-slate-500">Use high-resolution JPG/PNG images. Recommended size: 1200×800px.</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryItems.map((g) => (
          <div key={g.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden group relative">
            <img src={g.url} alt={g.title} className="w-full aspect-square object-cover" />
            <div className="p-3">
              <p className="text-sm font-medium text-slate-800 truncate">{g.title}</p>
              <p className="text-xs text-slate-400">{g.category}</p>
            </div>
            <button className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-lg text-rose-500 opacity-0 group-hover:opacity-100 transition"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
