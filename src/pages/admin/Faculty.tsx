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

type Faculty = {
  id?: string;
  slug: string;
  name: string;
  designation?: string | null;
  department_id?: string | null;
  bio?: string | null;
  photo_url?: string | null;
  email?: string | null;
  phone?: string | null;
  sort_order?: number;
};

export default function AdminFaculty() {
  const [items, setItems] = useState<Faculty[]>([]);
  const [depts, setDepts] = useState<{ id: string; name: string }[]>([]);
  const [editing, setEditing] = useState<Faculty | null>(null);

  const load = async () => {
    const [{ data: f }, { data: d }] = await Promise.all([
      supabase.from("faculty").select("*").order("sort_order"),
      supabase.from("departments").select("id,name").order("name"),
    ]);
    setItems((f as Faculty[]) ?? []);
    setDepts(d ?? []);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    const { error } = editing.id
      ? await supabase.from("faculty").update(editing).eq("id", editing.id)
      : await supabase.from("faculty").insert(editing);
    if (error) return toast.error(error.message);
    toast.success("Saved"); setEditing(null); load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("faculty").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Faculty</h1>
        <Button onClick={() => setEditing({ slug: "", name: "", sort_order: 0 })}><Plus className="w-4 h-4 mr-2" />New</Button>
      </div>
      <div className="grid gap-3">
        {items.map((m) => (
          <Card key={m.id} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {m.photo_url && <img src={m.photo_url} className="w-12 h-12 rounded-full object-cover" alt="" />}
              <div>
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-muted-foreground">{m.designation}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(m)}><Pencil className="w-4 h-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => remove(m.id!)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-2xl p-6 space-y-4 my-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} faculty</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
              <div><Label>Designation</Label><Input value={editing.designation ?? ""} onChange={(e) => setEditing({ ...editing, designation: e.target.value })} /></div>
              <div>
                <Label>Department</Label>
                <select className="w-full border rounded-md h-10 px-3 bg-background" value={editing.department_id ?? ""} onChange={(e) => setEditing({ ...editing, department_id: e.target.value || null })}>
                  <option value="">—</option>
                  {depts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
              <div><Label>Email</Label><Input value={editing.email ?? ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} /></div>
              <div><Label>Phone</Label><Input value={editing.phone ?? ""} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} /></div>
            </div>
            <div><Label>Bio</Label><Textarea value={editing.bio ?? ""} onChange={(e) => setEditing({ ...editing, bio: e.target.value })} /></div>
            <div><Label>Photo</Label><ImageUpload value={editing.photo_url} onChange={(url) => setEditing({ ...editing, photo_url: url })} folder="faculty" /></div>
            <div><Label>Sort order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></div>
          </Card>
        </div>
      )}
    </div>
  );
}
