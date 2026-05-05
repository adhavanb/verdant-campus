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

type Page = {
  id?: string;
  slug: string;
  title: string;
  hero_eyebrow?: string | null;
  hero_subtitle?: string | null;
  hero_image_url?: string | null;
  body?: any;
};

const empty: Page = { slug: "", title: "", body: {} };

export default function AdminPages() {
  const [items, setItems] = useState<Page[]>([]);
  const [editing, setEditing] = useState<Page | null>(null);
  const [bodyText, setBodyText] = useState("{}");

  const load = async () => {
    const { data, error } = await supabase.from("pages").select("*").order("slug");
    if (error) toast.error(error.message);
    else setItems(data as Page[]);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    let body: any = {};
    try { body = JSON.parse(bodyText || "{}"); } catch { return toast.error("Body must be valid JSON"); }
    const payload = { ...editing, body };
    const { error } = editing.id
      ? await supabase.from("pages").update(payload).eq("id", editing.id)
      : await supabase.from("pages").insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this page?")) return;
    const { error } = await supabase.from("pages").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  const startEdit = (p: Page | null) => {
    const v = p ?? empty;
    setEditing(v);
    setBodyText(JSON.stringify(v.body ?? {}, null, 2));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Pages</h1>
          <p className="text-muted-foreground">Editable content pages (about, students, contact, etc.)</p>
        </div>
        <Button onClick={() => startEdit(null)}><Plus className="w-4 h-4 mr-2" />New page</Button>
      </div>

      <div className="grid gap-3">
        {items.map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-muted-foreground">/{p.slug}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => startEdit(p)}><Pencil className="w-4 h-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => remove(p.id!)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-2xl p-6 space-y-4 my-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit page" : "New page"}</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
              <div><Label>Title</Label><Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
            </div>
            <div><Label>Hero eyebrow</Label><Input value={editing.hero_eyebrow ?? ""} onChange={(e) => setEditing({ ...editing, hero_eyebrow: e.target.value })} /></div>
            <div><Label>Hero subtitle</Label><Textarea value={editing.hero_subtitle ?? ""} onChange={(e) => setEditing({ ...editing, hero_subtitle: e.target.value })} /></div>
            <div><Label>Hero image</Label><ImageUpload value={editing.hero_image_url} onChange={(url) => setEditing({ ...editing, hero_image_url: url })} folder="pages" /></div>
            <div>
              <Label>Body (JSON)</Label>
              <Textarea rows={10} value={bodyText} onChange={(e) => setBodyText(e.target.value)} className="font-mono text-xs" />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
              <Button onClick={save}>Save</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
