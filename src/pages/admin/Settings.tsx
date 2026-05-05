import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

type Setting = { key: string; value: any };

export default function AdminSettings() {
  const [items, setItems] = useState<Setting[]>([]);
  const [newKey, setNewKey] = useState("");

  const load = async () => {
    const { data, error } = await supabase.from("settings").select("*").order("key");
    if (error) toast.error(error.message); else setItems(data as Setting[]);
  };
  useEffect(() => { load(); }, []);

  const update = (key: string, v: string) => {
    setItems(items.map(i => i.key === key ? { ...i, _text: v } as any : i));
  };
  const save = async (s: any) => {
    let value: any;
    try { value = JSON.parse(s._text ?? JSON.stringify(s.value)); } catch { return toast.error("Invalid JSON"); }
    const { error } = await supabase.from("settings").update({ value }).eq("key", s.key);
    if (error) toast.error(error.message); else toast.success("Saved");
    load();
  };
  const create = async () => {
    if (!newKey) return;
    const { error } = await supabase.from("settings").insert({ key: newKey, value: {} });
    if (error) toast.error(error.message); else { setNewKey(""); load(); }
  };
  const remove = async (key: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("settings").delete().eq("key", key);
    if (error) toast.error(error.message); else load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Global site data as key/JSON pairs (e.g. <code>home_hero</code>, <code>contact_info</code>, <code>social_links</code>).</p>
      </div>
      <Card className="p-4 flex gap-2">
        <Input placeholder="new_key" value={newKey} onChange={(e) => setNewKey(e.target.value)} />
        <Button onClick={create}><Plus className="w-4 h-4 mr-2" />Add</Button>
      </Card>
      {items.map((s: any) => (
        <Card key={s.key} className="p-4 space-y-3">
          <div className="flex justify-between items-center">
            <Label className="text-base font-mono">{s.key}</Label>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => save(s)}>Save</Button>
              <Button size="sm" variant="destructive" onClick={() => remove(s.key)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>
          <Textarea
            rows={6}
            className="font-mono text-xs"
            defaultValue={JSON.stringify(s.value, null, 2)}
            onChange={(e) => update(s.key, e.target.value)}
          />
        </Card>
      ))}
    </div>
  );
}
