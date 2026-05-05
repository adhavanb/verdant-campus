import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import ImageUpload from "@/components/admin/ImageUpload";
import BlockEditor from "@/components/admin/BlockEditor";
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

  const load = async () => {
    const { data, error } = await supabase.from("pages").select("*").order("slug");
    if (error) toast.error(error.message);
    else setItems(data as Page[]);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    
    // Remove ID from payload for updates to avoid conflicts
    const { id, ...payload } = editing;
    
    const { error } = id
      ? await supabase.from("pages").update(payload).eq("id", id)
      : await supabase.from("pages").insert(payload);
      
    if (error) {
      console.error("Save error:", error);
      return toast.error(error.message);
    }
    
    toast.success("Saved successfully");
    setEditing(null); 
    load(); // Re-fetch list
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this page?")) return;
    const { error } = await supabase.from("pages").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  const startEdit = (p: Page | null) => {
    setEditing(p ?? { ...empty, body: { blocks: [] } });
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
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-2xl p-6 space-y-4 my-8 shrink-0">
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
              <Label className="mb-2 block">Content Blocks</Label>
              <BlockEditor 
                value={editing.body || { blocks: [] }} 
                onChange={(body) => setEditing({ ...editing, body })} 
              />
            </div>

            {editing.slug === "about" && (
              <div className="space-y-6 pt-4 border-t">
                <h3 className="font-bold text-lg">Leadership Profiles</h3>
                {["founder", "chairperson", "secretary", "principal"].map((key) => (
                  <Card key={key} className="p-4 space-y-3 bg-muted/30">
                    <h4 className="font-semibold capitalize text-agri-primary">{key} Details</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Name</Label>
                        <Input 
                          value={editing.body?.[key]?.name || ""} 
                          onChange={(e) => setEditing({
                            ...editing,
                            body: {
                              ...editing.body,
                              [key]: { ...(editing.body?.[key] || {}), name: e.target.value }
                            }
                          })} 
                        />
                      </div>
                      <div>
                        <Label>Role</Label>
                        <Input 
                          value={editing.body?.[key]?.role || ""} 
                          onChange={(e) => setEditing({
                            ...editing,
                            body: {
                              ...editing.body,
                              [key]: { ...(editing.body?.[key] || {}), role: e.target.value }
                            }
                          })} 
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Message</Label>
                      <Textarea 
                        value={editing.body?.[key]?.message || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            [key]: { ...(editing.body?.[key] || {}), message: e.target.value }
                          }
                        })} 
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label>Profile Photo</Label>
                      <ImageUpload 
                        value={editing.body?.[key]?.image_url} 
                        onChange={(url) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            [key]: { ...(editing.body?.[key] || {}), image_url: url }
                          }
                        })} 
                        folder="about" 
                      />
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {editing.slug === "home" && (
              <div className="space-y-6 pt-4 border-t">
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Welcome Section</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Eyebrow</Label>
                      <Input 
                        value={editing.body?.welcome?.eyebrow || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            welcome: { ...(editing.body?.welcome || {}), eyebrow: e.target.value }
                          }
                        })} 
                      />
                    </div>
                    <div>
                      <Label>Stat Value (e.g. 25+)</Label>
                      <Input 
                        value={editing.body?.welcome?.statValue || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            welcome: { ...(editing.body?.welcome || {}), statValue: e.target.value }
                          }
                        })} 
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Title</Label>
                    <Input 
                      value={editing.body?.welcome?.title || ""} 
                      onChange={(e) => setEditing({
                        ...editing,
                        body: {
                          ...editing.body,
                          welcome: { ...(editing.body?.welcome || {}), title: e.target.value }
                        }
                      })} 
                    />
                  </div>
                  <div>
                    <Label>Paragraph 1</Label>
                    <Textarea 
                      value={editing.body?.welcome?.paragraph1 || ""} 
                      onChange={(e) => setEditing({
                        ...editing,
                        body: {
                          ...editing.body,
                          welcome: { ...(editing.body?.welcome || {}), paragraph1: e.target.value }
                        }
                      })} 
                    />
                  </div>
                  <div>
                    <Label>Paragraph 2</Label>
                    <Textarea 
                      value={editing.body?.welcome?.paragraph2 || ""} 
                      onChange={(e) => setEditing({
                        ...editing,
                        body: {
                          ...editing.body,
                          welcome: { ...(editing.body?.welcome || {}), paragraph2: e.target.value }
                        }
                      })} 
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Label>Image 1 (Large)</Label>
                      <ImageUpload 
                        value={editing.body?.welcome?.image1} 
                        onChange={(url) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            welcome: { ...(editing.body?.welcome || {}), image1: url }
                          }
                        })} 
                        folder="home" 
                      />
                    </div>
                    <div>
                      <Label>Image 2 (Bottom Right)</Label>
                      <ImageUpload 
                        value={editing.body?.welcome?.image2} 
                        onChange={(url) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            welcome: { ...(editing.body?.welcome || {}), image2: url }
                          }
                        })} 
                        folder="home" 
                      />
                    </div>
                    <div>
                      <Label>Image 3 (Top Right)</Label>
                      <ImageUpload 
                        value={editing.body?.welcome?.image3} 
                        onChange={(url) => setEditing({
                          ...editing,
                          body: {
                            ...editing.body,
                            welcome: { ...(editing.body?.welcome || {}), image3: url }
                          }
                        })} 
                        folder="home" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-bold text-lg">News & Events Section</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Eyebrow</Label>
                      <Input 
                        value={editing.body?.newsEyebrow || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, newsEyebrow: e.target.value }
                        })} 
                      />
                    </div>
                    <div>
                      <Label>Title</Label>
                      <Input 
                        value={editing.body?.newsTitle || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, newsTitle: e.target.value }
                        })} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-bold text-lg">Career Scope Section</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Eyebrow</Label>
                      <Input 
                        value={editing.body?.scopeEyebrow || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, scopeEyebrow: e.target.value }
                        })} 
                      />
                    </div>
                    <div>
                      <Label>Title</Label>
                      <Input 
                        value={editing.body?.scopeTitle || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, scopeTitle: e.target.value }
                        })} 
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Subtitle</Label>
                    <Textarea 
                      value={editing.body?.scopeSubtitle || ""} 
                      onChange={(e) => setEditing({
                        ...editing,
                        body: { ...editing.body, scopeSubtitle: e.target.value }
                      })} 
                    />
                  </div>
                  <div>
                    <Label>Items (One per line)</Label>
                    <Textarea 
                      value={editing.body?.scope_items?.map((i: any) => i.text).join("\n") || ""} 
                      onChange={(e) => setEditing({
                        ...editing,
                        body: {
                          ...editing.body,
                          scope_items: e.target.value.split("\n").filter(t => t.trim()).map(text => ({ text }))
                        }
                      })} 
                      rows={6}
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-bold text-lg">Departments Section</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Eyebrow</Label>
                      <Input 
                        value={editing.body?.deptsEyebrow || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, deptsEyebrow: e.target.value }
                        })} 
                      />
                    </div>
                    <div>
                      <Label>Title</Label>
                      <Input 
                        value={editing.body?.deptsTitle || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, deptsTitle: e.target.value }
                        })} 
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Subtitle</Label>
                    <Textarea 
                      value={editing.body?.deptsSubtitle || ""} 
                      onChange={(e) => setEditing({
                        ...editing,
                        body: { ...editing.body, deptsSubtitle: e.target.value }
                      })} 
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-bold text-lg">Infrastructure Section</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Eyebrow</Label>
                      <Input 
                        value={editing.body?.infraEyebrow || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, infraEyebrow: e.target.value }
                        })} 
                      />
                    </div>
                    <div>
                      <Label>Title</Label>
                      <Input 
                        value={editing.body?.infraTitle || ""} 
                        onChange={(e) => setEditing({
                          ...editing,
                          body: { ...editing.body, infraTitle: e.target.value }
                        })} 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Facility Items</Label>
                    {editing.body?.infrastructure_items?.map((item: any, idx: number) => (
                      <div key={idx} className="flex gap-2 items-start bg-muted/30 p-2 rounded-lg">
                        <div className="flex-1 space-y-2">
                          <Input 
                            placeholder="Facility Title"
                            value={item.title} 
                            onChange={(e) => {
                              const newItems = [...editing.body.infrastructure_items];
                              newItems[idx].title = e.target.value;
                              setEditing({ ...editing, body: { ...editing.body, infrastructure_items: newItems }});
                            }}
                          />
                          <Input 
                            placeholder="Short Description"
                            value={item.desc} 
                            onChange={(e) => {
                              const newItems = [...editing.body.infrastructure_items];
                              newItems[idx].desc = e.target.value;
                              setEditing({ ...editing, body: { ...editing.body, infrastructure_items: newItems }});
                            }}
                          />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => {
                            const newItems = editing.body.infrastructure_items.filter((_: any, i: number) => i !== idx);
                            setEditing({ ...editing, body: { ...editing.body, infrastructure_items: newItems }});
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => {
                        const newItems = [...(editing.body?.infrastructure_items || []), { title: "", desc: "" }];
                        setEditing({ ...editing, body: { ...editing.body, infrastructure_items: newItems }});
                      }}
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add Facility
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {editing.slug === "approval-orders" && (
              <div className="space-y-6 pt-4 border-t">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-agri-primary">Documents (PDFs)</h3>
                    <Button size="sm" variant="outline" onClick={() => setEditing({
                      ...editing,
                      body: { ...editing.body, orders: [...(editing.body?.orders || []), { tag: "", title: "", subtitle: "", href: "" }] }
                    })}>
                      <Plus className="w-4 h-4 mr-2" /> Add Document
                    </Button>
                  </div>
                  <div className="grid gap-3">
                    {editing.body?.orders?.map((doc: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl space-y-3 bg-muted/20 relative">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="absolute top-2 right-2 text-destructive"
                          onClick={() => {
                            const newOrders = editing.body.orders.filter((_: any, i: number) => i !== idx);
                            setEditing({ ...editing, body: { ...editing.body, orders: newOrders }});
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        <div className="grid grid-cols-4 gap-3">
                          <div className="col-span-1">
                            <Label>Tag (e.g. G.O.)</Label>
                            <Input value={doc.tag} onChange={e => {
                              const newOrders = [...editing.body.orders];
                              newOrders[idx].tag = e.target.value;
                              setEditing({ ...editing, body: { ...editing.body, orders: newOrders }});
                            }} />
                          </div>
                          <div className="col-span-3">
                            <Label>Title</Label>
                            <Input value={doc.title} onChange={e => {
                              const newOrders = [...editing.body.orders];
                              newOrders[idx].title = e.target.value;
                              setEditing({ ...editing, body: { ...editing.body, orders: newOrders }});
                            }} />
                          </div>
                        </div>
                        <div>
                          <Label>Subtitle</Label>
                          <Input value={doc.subtitle} onChange={e => {
                            const newOrders = [...editing.body.orders];
                            newOrders[idx].subtitle = e.target.value;
                            setEditing({ ...editing, body: { ...editing.body, orders: newOrders }});
                          }} />
                        </div>
                        <div>
                          <Label>File Document (PDF)</Label>
                          <ImageUpload 
                            value={doc.href} 
                            accept="application/pdf"
                            label="Upload PDF"
                            folder="orders"
                            onChange={url => {
                              const newOrders = [...editing.body.orders];
                              newOrders[idx].href = url;
                              setEditing({ ...editing, body: { ...editing.body, orders: newOrders }});
                            }} 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {editing.slug === "governance" && (
              <div className="space-y-6 pt-4 border-t">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-agri-primary">Advisory Committee</h3>
                    <Button size="sm" variant="outline" onClick={() => setEditing({
                      ...editing,
                      body: { ...editing.body, advisory: [...(editing.body?.advisory || []), { name: "", title: "", description: "", image_url: "" }] }
                    })}>
                      <Plus className="w-4 h-4 mr-2" /> Add Advisor
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {editing.body?.advisory?.map((adv: any, idx: number) => (
                      <Card key={idx} className="p-4 space-y-3 bg-muted/20">
                        <div className="flex justify-between">
                          <Label className="text-agri-primary font-bold">Advisor #{idx + 1}</Label>
                          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => {
                            const newList = editing.body.advisory.filter((_: any, i: number) => i !== idx);
                            setEditing({ ...editing, body: { ...editing.body, advisory: newList }});
                          }}><Trash2 className="w-4 h-4" /></Button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Name</Label>
                            <Input value={adv.name} onChange={e => {
                              const newList = [...editing.body.advisory];
                              newList[idx].name = e.target.value;
                              setEditing({ ...editing, body: { ...editing.body, advisory: newList }});
                            }} />
                          </div>
                          <div>
                            <Label>Title / Position</Label>
                            <Input value={adv.title} onChange={e => {
                              const newList = [...editing.body.advisory];
                              newList[idx].title = e.target.value;
                              setEditing({ ...editing, body: { ...editing.body, advisory: newList }});
                            }} />
                          </div>
                        </div>
                        <div>
                          <Label>Full Biography</Label>
                          <Textarea value={adv.description} rows={4} onChange={e => {
                            const newList = [...editing.body.advisory];
                            newList[idx].description = e.target.value;
                            setEditing({ ...editing, body: { ...editing.body, advisory: newList }});
                          }} />
                        </div>
                        <div>
                          <Label>Photo</Label>
                          <ImageUpload value={adv.image_url} folder="governance" onChange={url => {
                            const newList = [...editing.body.advisory];
                            newList[idx].image_url = url;
                            setEditing({ ...editing, body: { ...editing.body, advisory: newList }});
                          }} />
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {["governingCouncil", "boardOfStudies", "womenCommittee"].map(committee => (
                  <div key={committee} className="space-y-4 pt-6 border-t">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg text-agri-primary capitalize">{committee.replace(/([A-Z])/g, " $1").trim()}</h3>
                      <Button size="sm" variant="outline" onClick={() => setEditing({
                        ...editing,
                        body: { ...editing.body, [committee]: [...(editing.body?.[committee] || []), { name: "", designation: "" }] }
                      })}>
                        <Plus className="w-4 h-4 mr-2" /> Add Member
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {editing.body?.[committee]?.map((m: any, idx: number) => (
                        <div key={idx} className="flex gap-2 bg-muted/20 p-2 rounded-lg">
                          <Input placeholder="Member Name" className="w-1/2" value={m.name} onChange={e => {
                            const newList = [...editing.body[committee]];
                            newList[idx].name = e.target.value;
                            setEditing({ ...editing, body: { ...editing.body, [committee]: newList }});
                          }} />
                          <Input placeholder="Designation" className="flex-1" value={m.designation} onChange={e => {
                            const newList = [...editing.body[committee]];
                            newList[idx].designation = e.target.value;
                            setEditing({ ...editing, body: { ...editing.body, [committee]: newList }});
                          }} />
                          <Button variant="ghost" size="sm" onClick={() => {
                            const newList = editing.body[committee].filter((_: any, i: number) => i !== idx);
                            setEditing({ ...editing, body: { ...editing.body, [committee]: newList }});
                          }}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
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
