import { Upload, FileText, Image as ImageIcon, CheckCircle, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { API_BASE_URL, getFullUrl } from "@/config";

interface UploadBoxProps {
  accept?: string;
  label?: string;
  type?: "image" | "pdf";
  value?: string;
  onChange?: (url: string) => void;
}

export default function UploadBox({ 
  accept = "image/*", 
  label = "Upload image", 
  type = "image",
  value,
  onChange 
}: UploadBoxProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const Icon = type === "pdf" ? FileText : ImageIcon;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_BASE_URL}/upload.php`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.status === "success" && onChange) {
        onChange(data.url);
      }
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => ref.current?.click()}
      className={`w-full border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center gap-1 transition group ${
        value ? "border-emerald-200 bg-emerald-50/30" : "border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/50"
      }`}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
        value ? "bg-emerald-100" : "bg-slate-100 group-hover:bg-indigo-100"
      }`}>
        {uploading ? (
          <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
        ) : value ? (
          <CheckCircle className="w-5 h-5 text-emerald-600" />
        ) : (
          <Upload className="w-5 h-5 text-slate-500 group-hover:text-indigo-600" />
        )}
      </div>
      <p className="text-[11px] font-bold text-slate-700">
        {uploading ? "Uploading..." : value ? "Change Image" : label}
      </p>
      {value && (
        <div className="w-full mt-1">
          <p className="text-[9px] text-emerald-600 font-bold truncate text-center opacity-70 px-4">
            {value.split('/').pop()}
          </p>
        </div>
      )}
      
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleFileChange}
      />
    </button>
  );
}
