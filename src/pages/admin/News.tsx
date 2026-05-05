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

type News = {
  id?: string;
  title: string;
  slug: string;
  vol_label?: string | null;
  issue_date?: string | null;
  summary?: string | null;
  cover_url?: string | null;
  pdf_url?: string | null;
  published?: boolean;
};

export default function AdminNews() {
  const [items, setItems] = useState<News[]>([]);
  const [editing, setEditing] = useState<News | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from("news_events").select("*").order("issue_date", { ascending: false });
    if (error) toast.error(error.message); else setItems(data as News[]);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    const payload = { ...editing, issue_date: editing.issue_date || null };
    const { error } = editing.id
      ? await supabase.from("news_events").update(payload).eq("id", editing.id)
      : await supabase.from("news_events").insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Saved"); setEditing(null); load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("news_events").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">News & Newsletter</h1>
        <Button onClick={() => setEditing({ title: "", slug: "", published: true })}><Plus className="w-4 h-4 mr-2" />New</Button>
      </div>
      <div className="grid gap-3">
        {items.map((n) => (
          <Card key={n.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">{n.title} {!n.published && <span className="text-xs text-muted-foreground">(draft)</span>}</div>
              <div className="text-sm text-muted-foreground">{n.vol_label} · {n.issue_date}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(n)}><Pencil className="w-4 h-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => remove(n.id!)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-2xl p-6 space-y-4 my-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} news</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Title</Label><Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
              <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
              <div><Label>Volume label</Label><Input value={editing.vol_label ?? ""} onChange={(e) => setEditing({ ...editing, vol_label: e.target.value })} /></div>
              <div><Label>Issue date</Label><Input type="date" value={editing.issue_date ?? ""} onChange={(e) => setEditing({ ...editing, issue_date: e.target.value })} /></div>
            </div>
            <div><Label>Summary</Label><Textarea value={editing.summary ?? ""} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} /></div>
            <div><Label>Cover image</Label><ImageUpload value={editing.cover_url} onChange={(url) => setEditing({ ...editing, cover_url: url })} folder="news" /></div>
            <div><Label>PDF / file</Label><ImageUpload value={editing.pdf_url} onChange={(url) => setEditing({ ...editing, pdf_url: url })} bucket="tender-files" folder="news" accept="application/pdf,image/*" label="Upload PDF" /></div>
            <label className="flex items-center gap-2"><input type="checkbox" checked={editing.published ?? true} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} /> Published</label>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></div>
          </Card>
        </div>
      )}
    </div>
  );
}
