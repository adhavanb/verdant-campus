import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import { toast } from "sonner";

type Course = {
  code: string;
  title: string;
  credits: string;
};

type Subject = {
  id: string;
  title: string;
  desc: string;
  quote?: string;
  courses: Course[];
};

type DeptContent = {
  overview: string;
  subjectAreas: Subject[];
};

type Dept = {
  id?: string;
  slug: string;
  name: string;
  summary?: string | null;
  cover_url?: string | null;
  sort_order?: number;
  content?: DeptContent | any;
};

const DEFAULT_CONTENT: DeptContent = {
  overview: "",
  subjectAreas: []
};

export default function AdminDepartments() {
  const [items, setItems] = useState<Dept[]>([]);
  const [editing, setEditing] = useState<Dept | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from("departments").select("*").order("sort_order");
    if (error) toast.error(error.message); else setItems(data as Dept[]);
  };
  useEffect(() => { load(); }, []);

  const openEditor = (dept?: Dept) => {
    if (dept) {
      setEditing({ ...dept, content: dept.content || DEFAULT_CONTENT });
    } else {
      setEditing({ slug: "", name: "", sort_order: 0, content: DEFAULT_CONTENT });
    }
  };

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

  const updateContent = (key: keyof DeptContent, value: any) => {
    setEditing((prev: any) => ({
      ...prev,
      content: { ...prev.content, [key]: value }
    }));
  };

  const addSubject = () => {
    const newSubject = { id: String((editing?.content?.subjectAreas?.length || 0) + 1).padStart(2, "0"), title: "", desc: "", courses: [] };
    updateContent("subjectAreas", [...(editing?.content?.subjectAreas || []), newSubject]);
  };

  const updateSubject = (index: number, key: keyof Subject, value: any) => {
    const newAreas = [...(editing?.content?.subjectAreas || [])];
    newAreas[index] = { ...newAreas[index], [key]: value };
    updateContent("subjectAreas", newAreas);
  };

  const removeSubject = (index: number) => {
    const newAreas = [...(editing?.content?.subjectAreas || [])];
    newAreas.splice(index, 1);
    updateContent("subjectAreas", newAreas);
  };

  const addCourse = (subjectIndex: number) => {
    const newAreas = [...(editing?.content?.subjectAreas || [])];
    newAreas[subjectIndex].courses.push({ code: "", title: "", credits: "" });
    updateContent("subjectAreas", newAreas);
  };

  const updateCourse = (subjectIndex: number, courseIndex: number, key: keyof Course, value: string) => {
    const newAreas = [...(editing?.content?.subjectAreas || [])];
    newAreas[subjectIndex].courses[courseIndex] = { ...newAreas[subjectIndex].courses[courseIndex], [key]: value };
    updateContent("subjectAreas", newAreas);
  };

  const removeCourse = (subjectIndex: number, courseIndex: number) => {
    const newAreas = [...(editing?.content?.subjectAreas || [])];
    newAreas[subjectIndex].courses.splice(courseIndex, 1);
    updateContent("subjectAreas", newAreas);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Departments</h1>
        <Button onClick={() => openEditor()}><Plus className="w-4 h-4 mr-2" />New</Button>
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
              <Button variant="outline" size="sm" onClick={() => openEditor(d)}><Pencil className="w-4 h-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => remove(d.id!)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <Card className="w-full max-w-4xl p-6 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center sticky top-0 bg-white z-10 pb-4 border-b">
              <h2 className="text-xl font-bold">{editing.id ? "Edit" : "New"} department</h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
                <Button onClick={save}><Save className="w-4 h-4 mr-2" /> Save</Button>
              </div>
            </div>
            
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="w-full grid grid-cols-2 mb-6">
                <TabsTrigger value="basic">Basic Info & Overview</TabsTrigger>
                <TabsTrigger value="subjects">Subject Areas & Courses</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
                  <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
                </div>
                <div><Label>Short Summary</Label><Input value={editing.summary ?? ""} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} /></div>
                <div><Label>Cover image</Label><ImageUpload value={editing.cover_url} onChange={(url) => setEditing({ ...editing, cover_url: url })} folder="departments" /></div>
                <div><Label>Sort order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></div>
                
                <div className="pt-4 border-t">
                  <Label>Detailed Overview</Label>
                  <Textarea rows={6} value={editing.content?.overview || ""} onChange={(e) => updateContent("overview", e.target.value)} placeholder="Full description of the department..." />
                </div>
              </TabsContent>

              <TabsContent value="subjects" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">Subject Areas</h3>
                  <Button size="sm" onClick={addSubject}><Plus className="w-4 h-4 mr-2" /> Add Subject Area</Button>
                </div>

                {editing.content?.subjectAreas?.map((subject: Subject, sIdx: number) => (
                  <Card key={sIdx} className="p-4 bg-muted/30 relative border-l-4 border-l-primary">
                    <Button variant="ghost" size="sm" className="absolute right-2 top-2 text-destructive" onClick={() => removeSubject(sIdx)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <div className="space-y-4 pr-8">
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <Label>ID</Label>
                          <Input value={subject.id} onChange={(e) => updateSubject(sIdx, "id", e.target.value)} placeholder="01" />
                        </div>
                        <div className="col-span-3">
                          <Label>Title</Label>
                          <Input value={subject.title} onChange={(e) => updateSubject(sIdx, "title", e.target.value)} placeholder="e.g. Agronomy" />
                        </div>
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea rows={3} value={subject.desc} onChange={(e) => updateSubject(sIdx, "desc", e.target.value)} />
                      </div>
                      
                      <div className="pt-4 border-t border-border/50">
                        <div className="flex justify-between items-center mb-3">
                          <Label>Courses Offered</Label>
                          <Button size="sm" variant="outline" onClick={() => addCourse(sIdx)}><Plus className="w-3 h-3 mr-1" /> Add Course</Button>
                        </div>
                        <div className="space-y-2">
                          {subject.courses?.map((course: Course, cIdx: number) => (
                            <div key={cIdx} className="flex gap-2 items-center">
                              <Input className="w-24" placeholder="AGR 101" value={course.code} onChange={(e) => updateCourse(sIdx, cIdx, "code", e.target.value)} />
                              <Input className="flex-1" placeholder="Course Title" value={course.title} onChange={(e) => updateCourse(sIdx, cIdx, "title", e.target.value)} />
                              <Input className="w-24" placeholder="1+1" value={course.credits} onChange={(e) => updateCourse(sIdx, cIdx, "credits", e.target.value)} />
                              <Button variant="ghost" size="icon" onClick={() => removeCourse(sIdx, cIdx)}><X className="w-4 h-4 text-destructive" /></Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      )}
    </div>
  );
}
