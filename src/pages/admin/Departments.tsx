import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";

type Dept = {
  id?: string;
  slug: string;
  name: string;
  summary?: string | null;
  cover_url?: string | null;
  sort_order?: number;
};

export default function AdminDepartments() {
  const [items, setItems] = useState<Dept[]>([]);
  const [editing, setEditing] = useState<Dept | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from("departments").select("*").order("sort_order");
    if (error) toast.error(error.message); else setItems(data as Dept[]);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    const { error } = editing.id
      ? await supabase.from("departments").update(editing).eq("id", editing.id)
      : await supabase.from("departments").insert(editing);
    if (error) return toast.error(error.message);
    toast.success("Saved"); setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("departments").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Departments</h1>
        <Button onClick={() => setEditing({ slug: "", name: "", sort_order: 0 })}><Plus className="w-4 h-4 mr-2" />New</Button>
      </div>
      <div className="grid gap-3">
        {items.map((d) => (
          <Card key={d.id} className="p-4 flex items-center justify-between">
            <div className="flex gap-4 items-center">
              {d.cover_url && <img src={d.cover_url} className="w-16 h-16 rounded object-cover" alt="" />}
              <div>
                <div className="font-semibold">{d.name}</div>
                <div className="text-sm text-muted-foreground">{d.summary}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(d)}><Pencil className="w-4 h-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => remove(d.id!)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-2xl p-6 space-y-4 my-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} department</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
            </div>
            <div><Label>Summary</Label><Textarea value={editing.summary ?? ""} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} /></div>
            <div><Label>Cover image</Label><ImageUpload value={editing.cover_url} onChange={(url) => setEditing({ ...editing, cover_url: url })} folder="departments" /></div>
            <div><Label>Sort order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></div>
          </Card>
        </div>
      )}
    </div>
  );
}
