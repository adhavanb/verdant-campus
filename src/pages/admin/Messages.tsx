import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

type Msg = { id: string; name: string; email: string; phone?: string | null; subject?: string | null; message: string; created_at: string };

export default function AdminMessages() {
  const [items, setItems] = useState<Msg[]>([]);
  const load = async () => {
    const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message); else setItems(data as Msg[]);
  };
  useEffect(() => { load(); }, []);
  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) toast.error(error.message); else load();
  };
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Contact Messages</h1>
      {items.length === 0 && <p className="text-muted-foreground">No messages yet.</p>}
      {items.map((m) => (
        <Card key={m.id} className="p-4">
          <div className="flex justify-between">
            <div>
              <div className="font-semibold">{m.name} <span className="text-sm text-muted-foreground font-normal">&lt;{m.email}&gt;</span></div>
              <div className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()} {m.phone && `· ${m.phone}`}</div>
              {m.subject && <div className="text-sm font-medium mt-2">{m.subject}</div>}
              <p className="text-sm mt-2 whitespace-pre-wrap">{m.message}</p>
            </div>
            <Button variant="destructive" size="sm" onClick={() => remove(m.id)}><Trash2 className="w-4 h-4" /></Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
