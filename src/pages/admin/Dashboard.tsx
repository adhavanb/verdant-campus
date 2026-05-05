import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { FileText, GraduationCap, Users, Newspaper, Image, FileWarning, Mail } from "lucide-react";

const cards = [
  { table: "pages", label: "Pages", icon: FileText },
  { table: "departments", label: "Departments", icon: GraduationCap },
  { table: "faculty", label: "Faculty", icon: Users },
  { table: "news_events", label: "News & Newsletter", icon: Newspaper },
  { table: "campus_gallery", label: "Gallery items", icon: Image },
  { table: "tenders", label: "Tenders", icon: FileWarning },
  { table: "contact_messages", label: "Messages", icon: Mail },
] as const;

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    (async () => {
      const result: Record<string, number> = {};
      await Promise.all(
        cards.map(async (c) => {
          const { count } = await supabase.from(c.table).select("*", { count: "exact", head: true });
          result[c.table] = count ?? 0;
        })
      );
      setCounts(result);
    })();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Manage all content for jkkmcas.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map(({ table, label, icon: Icon }) => (
          <Card key={table} className="p-5">
            <Icon className="w-6 h-6 text-primary mb-2" />
            <div className="text-3xl font-bold">{counts[table] ?? "—"}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
