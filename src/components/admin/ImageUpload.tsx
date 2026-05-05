import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { uploadFile } from "@/lib/storage";
import { toast } from "sonner";
import { Upload } from "lucide-react";

type Props = {
  value?: string | null;
  onChange: (url: string) => void;
  bucket?: "public-media" | "tender-files";
  folder?: string;
  accept?: string;
  label?: string;
};

export default function ImageUpload({ value, onChange, bucket = "public-media", folder, accept = "image/*", label = "Upload" }: Props) {
  const [busy, setBusy] = useState(false);

  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadFile(bucket, file, folder);
      onChange(url);
      toast.success("Uploaded");
    } catch (err: any) {
      toast.error(err.message ?? "Upload failed");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      {value && bucket === "public-media" && (
        value.toLowerCase().endsWith(".pdf") ? (
          <a href={value} target="_blank" rel="noreferrer" className="text-sm font-semibold text-agri-primary hover:underline block pb-2">
            View Current PDF
          </a>
        ) : (
          <img src={value} alt="" className="h-32 w-auto rounded-lg border object-cover" />
        )
      )}
      {value && bucket === "tender-files" && (
        <a href={value} target="_blank" rel="noreferrer" className="text-sm text-primary underline">View current file</a>
      )}
      <div className="flex gap-2">
        <label className="inline-flex">
          <input type="file" accept={accept} onChange={handle} className="hidden" />
          <Button type="button" variant="outline" disabled={busy} asChild>
            <span className="cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />
              {busy ? "Uploading..." : label}
            </span>
          </Button>
        </label>
        <Input
          placeholder="Or paste URL"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
