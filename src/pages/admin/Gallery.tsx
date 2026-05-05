import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";

type Item = { id?: string; title?: string | null; image_url: string; category?: string | null; sort_order?: number };

export default function AdminGallery() {
  const [items, setItems] = useState<Item[]>([]);
  const [editing, setEditing] = useState<Item | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from("campus_gallery").select("*").order("sort_order");
    if (error) toast.error(error.message); else setItems(data as Item[]);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing || !editing.image_url) return toast.error("Image required");
    const { error } = editing.id
      ? await supabase.from("campus_gallery").update(editing).eq("id", editing.id)
      : await supabase.from("campus_gallery").insert(editing);
    if (error) return toast.error(error.message);
    toast.success("Saved"); setEditing(null); load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("campus_gallery").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Campus Gallery</h1>
        <Button onClick={() => setEditing({ image_url: "", sort_order: 0 })}><Plus className="w-4 h-4 mr-2" />New</Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((i) => (
          <Card key={i.id} className="overflow-hidden">
            <img src={i.image_url} alt={i.title ?? ""} className="w-full aspect-square object-cover" />
            <div className="p-3 flex justify-between items-center">
              <div className="text-sm">{i.title}</div>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" onClick={() => setEditing(i)}>Edit</Button>
                <Button variant="destructive" size="sm" onClick={() => remove(i.id!)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} item</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>
            <div><Label>Image</Label><ImageUpload value={editing.image_url} onChange={(url) => setEditing({ ...editing, image_url: url })} folder="gallery" /></div>
            <div><Label>Title</Label><Input value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
            <div><Label>Category</Label><Input value={editing.category ?? ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} /></div>
            <div><Label>Sort order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></div>
          </Card>
        </div>
      )}
    </div>
  );
}
