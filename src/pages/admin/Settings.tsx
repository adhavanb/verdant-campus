import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import ImageUpload from "@/components/admin/ImageUpload";
import { Switch } from "@/components/ui/switch";

type Setting = { key: string; value: any };

export default function AdminSettings() {
  const [items, setItems] = useState<Setting[]>([]);
  const [newKey, setNewKey] = useState("");

  const load = async () => {
    const { data, error } = await supabase.from("settings").select("*").order("key");
    if (error) toast.error(error.message); else setItems(data as Setting[]);
  };
  useEffect(() => { load(); }, []);

  const updateJson = (key: string, v: string) => {
    setItems(items.map(i => i.key === key ? { ...i, _text: v } as any : i));
  };

  const updateValue = (key: string, newValue: any) => {
    setItems(items.map(i => i.key === key ? { ...i, value: newValue } : i));
  };

  const save = async (s: any) => {
    let value = s.value;
    if (s._text !== undefined) {
      try { value = JSON.parse(s._text); } catch { return toast.error("Invalid JSON"); }
    }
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
        <p className="text-muted-foreground">Global site data as key/JSON pairs.</p>
      </div>
      <Card className="p-4 flex gap-2">
        <Input placeholder="new_key" value={newKey} onChange={(e) => setNewKey(e.target.value)} />
        <Button onClick={create}><Plus className="w-4 h-4 mr-2" />Add</Button>
      </Card>
      
      {items.map((s: any) => (
        <Card key={s.key} className="p-4 space-y-4">
          <div className="flex justify-between items-center border-b pb-2">
            <Label className="text-base font-mono text-agri-primary font-bold">{s.key}</Label>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => save(s)}>Save {s.key}</Button>
              <Button size="sm" variant="destructive" onClick={() => remove(s.key)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>

          {s.key === "popup_notice" ? (
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div className="space-y-0.5">
                  <Label className="text-base">Enable Popup</Label>
                  <p className="text-sm text-muted-foreground">Show the bell icon and auto-open notice</p>
                </div>
                <Switch 
                  checked={s.value?.enabled ?? false} 
                  onCheckedChange={(enabled) => updateValue(s.key, { ...s.value, enabled })} 
                />
              </div>
              <div className="space-y-2">
                <Label>Notice Image (Full Screen Flyer)</Label>
                <ImageUpload 
                  value={s.value?.image_url} 
                  onChange={(url) => updateValue(s.key, { ...s.value, image_url: url })} 
                  folder="notices" 
                />
              </div>
            </div>
          ) : s.key === "site_config" ? (
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <Label>Contact Email</Label>
                <Input value={s.value?.contact_email || ""} onChange={(e) => updateValue(s.key, { ...s.value, contact_email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Contact Phone</Label>
                <Input value={s.value?.contact_phone || ""} onChange={(e) => updateValue(s.key, { ...s.value, contact_phone: e.target.value })} />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Office Address</Label>
                <Textarea value={s.value?.address || ""} onChange={(e) => updateValue(s.key, { ...s.value, address: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Facebook URL</Label>
                <Input value={s.value?.facebook_url || ""} onChange={(e) => updateValue(s.key, { ...s.value, facebook_url: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Instagram URL</Label>
                <Input value={s.value?.instagram_url || ""} onChange={(e) => updateValue(s.key, { ...s.value, instagram_url: e.target.value })} />
              </div>
            </div>
          ) : s.key === "academics_page" ? (
            <div className="space-y-4 pt-2">
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 space-y-4">
                <h4 className="font-bold text-agri-deep flex items-center gap-2">
                   Admission Details
                </h4>
                <div className="space-y-2">
                  <Label>Admission Procedure</Label>
                  <Textarea 
                    rows={4}
                    value={s.value?.admission?.procedure || ""} 
                    onChange={(e) => updateValue(s.key, { 
                      ...s.value, 
                      admission: { ...(s.value?.admission || {}), procedure: e.target.value } 
                    })} 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Application Info (Part 1)</Label>
                    <Textarea 
                      rows={3}
                      value={s.value?.admission?.applicationText1 || ""} 
                      onChange={(e) => updateValue(s.key, { 
                        ...s.value, 
                        admission: { ...(s.value?.admission || {}), applicationText1: e.target.value } 
                      })} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Application Info (Part 2)</Label>
                    <Textarea 
                      rows={3}
                      value={s.value?.admission?.applicationText2 || ""} 
                      onChange={(e) => updateValue(s.key, { 
                        ...s.value, 
                        admission: { ...(s.value?.admission || {}), applicationText2: e.target.value } 
                      })} 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Fees Information</Label>
                  <Input 
                    value={s.value?.admission?.fees || ""} 
                    onChange={(e) => updateValue(s.key, { 
                      ...s.value, 
                      admission: { ...(s.value?.admission || {}), fees: e.target.value } 
                    })} 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground text-xs">Advanced: Eligibility & Marks (JSON)</Label>
                <Textarea
                  rows={8}
                  className="font-mono text-xs bg-slate-950 text-emerald-400 border-slate-800"
                  value={s._text !== undefined ? s._text : JSON.stringify(s.value, null, 2)}
                  onChange={(e) => updateJson(s.key, e.target.value)}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground mb-1">Edit raw JSON data for this setting:</p>
              <Textarea
                rows={12}
                className="font-mono text-xs mt-2 bg-slate-950 text-emerald-400 border-slate-800"
                value={s._text !== undefined ? s._text : JSON.stringify(s.value, null, 2)}
                onChange={(e) => updateJson(s.key, e.target.value)}
              />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
