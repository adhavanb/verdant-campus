import { Upload, FileText, Image as ImageIcon } from "lucide-react";
import { useRef, useState } from "react";

export default function UploadBox({ accept = "image/*", label = "Upload image", type = "image" }: { accept?: string; label?: string; type?: "image" | "pdf" }) {
  const ref = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const Icon = type === "pdf" ? FileText : ImageIcon;

  return (
    <button
      type="button"
      onClick={() => ref.current?.click()}
      className="w-full border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/50 rounded-xl p-6 flex flex-col items-center justify-center gap-2 transition group"
    >
      <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition">
        {file ? <Icon className="w-5 h-5 text-indigo-600" /> : <Upload className="w-5 h-5 text-slate-500 group-hover:text-indigo-600" />}
      </div>
      <p className="text-sm font-medium text-slate-700">{file?.name ?? label}</p>
      <p className="text-xs text-slate-400">Click to browse (mock)</p>
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />
    </button>
  );
}
