import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";

type Tender = {
  id?: string;
  ref_no?: string | null;
  title: string;
  deadline?: string | null;
  status: "open" | "closed";
  file_url?: string | null;
};

export default function AdminTenders() {
  const [items, setItems] = useState<Tender[]>([]);
  const [editing, setEditing] = useState<Tender | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from("tenders").select("*").order("posted_at", { ascending: false });
    if (error) toast.error(error.message); else setItems(data as Tender[]);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    const payload = { ...editing, deadline: editing.deadline || null };
    const { error } = editing.id
      ? await supabase.from("tenders").update(payload).eq("id", editing.id)
      : await supabase.from("tenders").insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Saved"); setEditing(null); load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("tenders").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Tenders</h1>
        <Button onClick={() => setEditing({ title: "", status: "open" })}><Plus className="w-4 h-4 mr-2" />New</Button>
      </div>
      <div className="grid gap-3">
        {items.map((t) => (
          <Card key={t.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">{t.title}</div>
              <div className="text-sm text-muted-foreground">{t.ref_no} · Deadline {t.deadline} · <span className={t.status === "open" ? "text-green-600" : "text-red-600"}>{t.status}</span></div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(t)}><Pencil className="w-4 h-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => remove(t.id!)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-2xl p-6 space-y-4 my-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} tender</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Reference No</Label><Input value={editing.ref_no ?? ""} onChange={(e) => setEditing({ ...editing, ref_no: e.target.value })} /></div>
              <div><Label>Status</Label>
                <select className="w-full border rounded-md h-10 px-3 bg-background" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as any })}>
                  <option value="open">Open</option><option value="closed">Closed</option>
                </select>
              </div>
            </div>
            <div><Label>Title</Label><Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
            <div><Label>Deadline</Label><Input type="date" value={editing.deadline ?? ""} onChange={(e) => setEditing({ ...editing, deadline: e.target.value })} /></div>
            <div><Label>Document</Label><ImageUpload value={editing.file_url} onChange={(url) => setEditing({ ...editing, file_url: url })} bucket="tender-files" folder="tenders" accept="application/pdf" label="Upload PDF" /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></div>
          </Card>
        </div>
      )}
    </div>
  );
}
