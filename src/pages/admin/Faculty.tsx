import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  experience?: string | null;
  profile_details?: any;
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

  const updateProfile = (key: string, value: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      profile_details: {
        ...(editing.profile_details || {}),
        [key]: value
      }
    });
  };

  const p = editing?.profile_details || {};

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Faculty</h1>
        <Button onClick={() => setEditing({ slug: "", name: "", sort_order: 0, profile_details: {} })}><Plus className="w-4 h-4 mr-2" />New</Button>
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
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-3xl p-6 space-y-6 my-8 shrink-0">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} faculty</h2>
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}><X className="w-4 h-4" /></Button>
            </div>

            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="w-full grid grid-cols-4 mb-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="academic">Academic</TabsTrigger>
                <TabsTrigger value="teaching">Teaching</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>
              
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Name</Label>
                    <Input 
                      value={editing.name} 
                      onChange={(e) => {
                        const name = e.target.value;
                        const slug = editing.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                        setEditing({ ...editing, name, slug });
                      }} 
                    />
                  </div>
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
                  <div><Label>Experience</Label><Input value={editing.experience ?? ""} onChange={(e) => setEditing({ ...editing, experience: e.target.value })} placeholder="e.g. 7 yrs" /></div>
                  <div><Label>Sort order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></div>
                </div>
                <div><Label>Bio</Label><Textarea value={editing.bio ?? ""} onChange={(e) => setEditing({ ...editing, bio: e.target.value })} /></div>
                <div><Label>Photo</Label><ImageUpload value={editing.photo_url} onChange={(url) => setEditing({ ...editing, photo_url: url })} folder="faculty" /></div>
              </TabsContent>

              <TabsContent value="academic" className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Date of Birth & Age</Label><Input value={p.dob ?? ""} onChange={(e) => updateProfile("dob", e.target.value)} /></div>
                  <div><Label>Educational Qualification</Label><Input value={p.qualification ?? ""} onChange={(e) => updateProfile("qualification", e.target.value)} /></div>
                  <div><Label>Additional Qualifications</Label><Input value={p.additionalQualifications ?? ""} onChange={(e) => updateProfile("additionalQualifications", e.target.value)} /></div>
                  <div><Label>Specialization</Label><Input value={p.specialization ?? ""} onChange={(e) => updateProfile("specialization", e.target.value)} /></div>
                </div>
              </TabsContent>

              <TabsContent value="teaching" className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Courses Handled</Label><Input value={p.coursesHandled ?? ""} onChange={(e) => updateProfile("coursesHandled", e.target.value)} /></div>
                  <div><Label>Students Guided</Label><Input value={p.studentsGuided ?? ""} onChange={(e) => updateProfile("studentsGuided", e.target.value)} /></div>
                  <div><Label>Course Manuals</Label><Input value={p.manuals ?? ""} onChange={(e) => updateProfile("manuals", e.target.value)} /></div>
                  <div><Label>Books / Chapters</Label><Input value={p.books ?? ""} onChange={(e) => updateProfile("books", e.target.value)} /></div>
                  <div><Label>Research Articles</Label><Input value={p.articles ?? ""} onChange={(e) => updateProfile("articles", e.target.value)} /></div>
                  <div><Label>Tech Developed</Label><Input value={p.varieties ?? ""} onChange={(e) => updateProfile("varieties", e.target.value)} /></div>
                </div>
              </TabsContent>

              <TabsContent value="achievements" className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Notable Achievements</Label><Input value={p.achievements ?? ""} onChange={(e) => updateProfile("achievements", e.target.value)} /></div>
                  <div><Label>Awards</Label><Input value={p.awards ?? ""} onChange={(e) => updateProfile("awards", e.target.value)} /></div>
                  <div className="col-span-2"><Label>Additional Responsibilities</Label><Textarea value={p.responsibilities ?? ""} onChange={(e) => updateProfile("responsibilities", e.target.value)} /></div>
                  <div><Label>Workshops Organized</Label><Input value={p.workshopsOrganized ?? ""} onChange={(e) => updateProfile("workshopsOrganized", e.target.value)} /></div>
                  <div><Label>Workshops Attended</Label><Input value={p.workshopsAttended ?? ""} onChange={(e) => updateProfile("workshopsAttended", e.target.value)} /></div>
                  <div><Label>Membership in Professional Bodies</Label><Input value={p.memberships ?? ""} onChange={(e) => updateProfile("memberships", e.target.value)} /></div>
                  <div><Label>Others</Label><Input value={p.others ?? ""} onChange={(e) => updateProfile("others", e.target.value)} /></div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
              <Button onClick={save}>Save Changes</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
