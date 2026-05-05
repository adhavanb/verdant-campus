import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

const DEFAULT_ACADEMICS_DATA = {
  programmes: [
    { code: "B.Sc.", title: "B.Sc. (Hons.) Agriculture", note: "Accredited by ICAR, New Delhi" },
    { code: "B.Sc.", title: "B.Sc. (Hons.) Horticulture", note: "Affiliated to TNAU, Coimbatore" }
  ],
  admission: {
    procedure: "Sanctioned admission capacity has been admitted through Tamil Nadu Agricultural University single window system counseling and the remaining directly by the Management of JKKMCAS - T.N. Palayam duly following the Tamil Nadu Agricultural university eligibility norms and merit. Non resident of India (NRI) Students shall also be eligible for admission as per the norms prescribed by Tamil Nadu Agricultural University.",
    applicationText1: "Application forms for admission to the management quota can be obtained from the office of Principal, J.K.K. Munirajah College Of Agricultural Science, T.N. Palayam.",
    applicationText2: "For details on admission under management quota, the Trust office Annai J.K.K Sampoorani Ammal Charitable Trust, Komarapalayam Namakkal District / JKKMCAS, T.N Palayam, Erode District may be contacted.",
    fees: "Fees prescribed by Tamil Nadu Agricultural University will be followed.",
    eligibility: [
      { group: "Group I:", subjects: "Mathematics, Physics, Chemistry, Biology" },
      { group: "Group II:", subjects: "Physics, Chemistry, Biology with a fourth (elective) subject viz., Biotechnology, Microbiology, Biochemistry and Home Science." },
      { group: "Group II(A):", subjects: "Physics, Botany and Zoology." }
    ],
    qualifyingMarks: [
      { cat: "OC", desc: "55% aggregate of all the four required subjects" },
      { cat: "BC & BCM", desc: "50% aggregate of all the four required subjects" },
      { cat: "MBC & DNC", desc: "45% aggregate of all the four required subjects" },
      { cat: "SC / SCA", desc: "A pass in qualifying examination" },
      { cat: "ST", desc: "A pass in qualifying examination" }
    ]
  },
  curriculum: {
    subtitle: "B.Sc. (Hons.) Agri 2017 - List of courses",
    semesters: [
      "I Year I Semester", "I Year II Semester", "II Year III Semester", "II Year IV Semester",
      "III Year V Semester", "III Year VI Semester", "IV Year VII Semester", "IV Year VIII Semester",
      "Optional courses & Syllabus"
    ]
  },
  assessment: {
    midSemester: [
      "Writing the mid-semester examination is a pre-requisite for writing the final theory and practical examinations.",
      "Mid semester is the internal component which will be conducted on 52nd day form the commencement of the semester.",
      "The mid semester examinations are to be conducted in the regular classes. Students failing to write mid-semester examination, will not be permitted to attend the classes further in the course concerned and the student will be awarded 'E' grade."
    ],
    practical: [
      "The practical examination is to be conducted on the last practical class.",
      "Submission of bona fide practical records certified by the Course Teacher is a pre-requisite for appearing in the practical examinations failing which 'F' grade will be awarded.",
      "Maximum marks allotted for practical is 40 (Write up - 25; Record - 5; Assignment – 5 and Viva Voce – 5).",
      "If a student fails to write practical examination, 'F' grade will be awarded. The student has to appear for the reappearance examination."
    ],
    theory: [
      "The final theory examinations are conducted outside the working days of the semester.",
      "The final theory examinations are conducted for 40 marks.",
      "The preparation of question papers and evaluation of answer sheets of final theory examination will be done by the Tamil Nadu Agricultural University."
    ],
    breaking: [
      "The minimum grade point to be secured for getting pass in a course is 6.00.",
      "In order to register for the III year courses (V semester), the students should successfully complete all the registered I year courses.",
      "In order to register for final year courses (VII semester), the students should successfully complete all the registered second year courses."
    ]
  }
};

export default function AdminAcademics() {
  const [data, setData] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data: result } = await supabase.from("settings").select("value").eq("key", "academics_page").maybeSingle();
      
      // Merge with defaults to ensure all fields exist for the editor
      const fetchedValue = result?.value as object | null;
      const mergedData = {
        ...DEFAULT_ACADEMICS_DATA,
        ...(fetchedValue || {})
      };
      
      setData(mergedData);
    };
    load();
  }, []);

  const save = async () => {
    setSaving(true);
    // Check if exists
    const { data: existing } = await supabase.from("settings").select("key").eq("key", "academics_page").maybeSingle();
    
    let error;
    if (existing) {
      const res = await supabase.from("settings").update({ value: data }).eq("key", "academics_page");
      error = res.error;
    } else {
      const res = await supabase.from("settings").insert({ key: "academics_page", value: data });
      error = res.error;
    }

    if (error) toast.error(error.message);
    else toast.success("Saved successfully");
    setSaving(false);
  };

  const updateNested = (category: string, field: string, value: any) => {
    setData((prev: any) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  if (!data) return <div className="p-10">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Academics Page Editor</h1>
        <Button onClick={save} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <Card className="p-6">
        <Tabs defaultValue="programmes" className="w-full">
          <TabsList className="w-full grid grid-cols-4 mb-6">
            <TabsTrigger value="programmes">Programmes</TabsTrigger>
            <TabsTrigger value="admission">Admission & Fees</TabsTrigger>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="assessment">Assessment</TabsTrigger>
          </TabsList>
          
          {/* PROGRAMMES */}
          <TabsContent value="programmes" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Degrees Offered</h3>
              <Button size="sm" variant="outline" onClick={() => setData({ ...data, programmes: [...(data?.programmes || []), { code: "B.Sc.", title: "", note: "" }] })}>
                <Plus className="w-4 h-4 mr-2" /> Add Programme
              </Button>
            </div>
            {data?.programmes?.map((p: any, i: number) => (
              <div key={i} className="flex gap-4 items-start p-4 border rounded-md relative group">
                <div className="flex-1 space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Label>Code (e.g. B.Sc.)</Label>
                      <Input value={p.code} onChange={e => {
                        const newP = [...data.programmes];
                        newP[i].code = e.target.value;
                        setData({...data, programmes: newP});
                      }} />
                    </div>
                    <div className="col-span-2">
                      <Label>Title</Label>
                      <Input value={p.title} onChange={e => {
                        const newP = [...data.programmes];
                        newP[i].title = e.target.value;
                        setData({...data, programmes: newP});
                      }} />
                    </div>
                  </div>
                  <div>
                    <Label>Note / Accreditation</Label>
                    <Input value={p.note} onChange={e => {
                      const newP = [...data.programmes];
                      newP[i].note = e.target.value;
                      setData({...data, programmes: newP});
                    }} />
                  </div>
                </div>
                <Button variant="ghost" className="text-destructive" onClick={() => {
                  const newP = [...data.programmes];
                  newP.splice(i, 1);
                  setData({...data, programmes: newP});
                }}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </TabsContent>

          {/* ADMISSION */}
          <TabsContent value="admission" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Admission Procedure</h3>
              <Textarea rows={4} value={data.admission.procedure} onChange={e => updateNested("admission", "procedure", e.target.value)} />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Application & Fees</h3>
              <div>
                <Label>Text Paragraph 1</Label>
                <Textarea value={data.admission.applicationText1} onChange={e => updateNested("admission", "applicationText1", e.target.value)} />
              </div>
              <div>
                <Label>Text Paragraph 2</Label>
                <Textarea value={data.admission.applicationText2} onChange={e => updateNested("admission", "applicationText2", e.target.value)} />
              </div>
              <div>
                <Label>Fees Note</Label>
                <Input value={data.admission.fees} onChange={e => updateNested("admission", "fees", e.target.value)} />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Eligibility Groups</h3>
                <Button size="sm" variant="outline" onClick={() => updateNested("admission", "eligibility", [...(data?.admission?.eligibility || []), { group: "", subjects: "" }])}>
                  <Plus className="w-4 h-4 mr-2" /> Add Group
                </Button>
              </div>
              {data?.admission?.eligibility?.map((e: any, i: number) => (
                <div key={i} className="flex gap-2">
                  <Input placeholder="Group name" className="w-1/4" value={e.group} onChange={evt => {
                    const newE = [...data.admission.eligibility];
                    newE[i].group = evt.target.value;
                    updateNested("admission", "eligibility", newE);
                  }} />
                  <Input placeholder="Subjects" className="flex-1" value={e.subjects} onChange={evt => {
                    const newE = [...data.admission.eligibility];
                    newE[i].subjects = evt.target.value;
                    updateNested("admission", "eligibility", newE);
                  }} />
                  <Button variant="ghost" size="icon" onClick={() => {
                    const newE = [...data.admission.eligibility];
                    newE.splice(i, 1);
                    updateNested("admission", "eligibility", newE);
                  }}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Qualifying Marks</h3>
                <Button size="sm" variant="outline" onClick={() => updateNested("admission", "qualifyingMarks", [...(data?.admission?.qualifyingMarks || []), { cat: "", desc: "" }])}>
                  <Plus className="w-4 h-4 mr-2" /> Add Mark Rule
                </Button>
              </div>
              {data?.admission?.qualifyingMarks?.map((m: any, i: number) => (
                <div key={i} className="flex gap-2">
                  <Input placeholder="Category (e.g. OC)" className="w-1/4" value={m.cat} onChange={evt => {
                    const newM = [...data.admission.qualifyingMarks];
                    newM[i].cat = evt.target.value;
                    updateNested("admission", "qualifyingMarks", newM);
                  }} />
                  <Input placeholder="Description" className="flex-1" value={m.desc} onChange={evt => {
                    const newM = [...data.admission.qualifyingMarks];
                    newM[i].desc = evt.target.value;
                    updateNested("admission", "qualifyingMarks", newM);
                  }} />
                  <Button variant="ghost" size="icon" onClick={() => {
                    const newM = [...data.admission.qualifyingMarks];
                    newM.splice(i, 1);
                    updateNested("admission", "qualifyingMarks", newM);
                  }}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* CURRICULUM */}
          <TabsContent value="curriculum" className="space-y-4">
            <div>
              <Label>Subtitle</Label>
              <Input value={data.curriculum.subtitle} onChange={e => updateNested("curriculum", "subtitle", e.target.value)} />
            </div>
            
            <div className="flex justify-between items-center mt-6">
              <h3 className="text-lg font-semibold">Semesters / Course Lists</h3>
              <Button size="sm" variant="outline" onClick={() => updateNested("curriculum", "semesters", [...(data?.curriculum?.semesters || []), ""])}>
                <Plus className="w-4 h-4 mr-2" /> Add Semester
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {data?.curriculum?.semesters?.map((s: string, i: number) => (
                <div key={i} className="flex gap-2">
                  <Input value={s} onChange={evt => {
                    const newS = [...data.curriculum.semesters];
                    newS[i] = evt.target.value;
                    updateNested("curriculum", "semesters", newS);
                  }} />
                  <Button variant="ghost" size="icon" onClick={() => {
                    const newS = [...data.curriculum.semesters];
                    newS.splice(i, 1);
                    updateNested("curriculum", "semesters", newS);
                  }}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* ASSESSMENT */}
          <TabsContent value="assessment" className="space-y-8">
            {["midSemester", "practical", "theory", "breaking"].map(type => (
              <div key={type} className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold capitalize">{type.replace(/([A-Z])/g, " $1").trim()}</h3>
                  <Button size="sm" variant="outline" onClick={() => updateNested("assessment", type, [...(data?.assessment?.[type] || []), ""])}>
                    <Plus className="w-4 h-4 mr-2" /> Add Rule
                  </Button>
                </div>
                {data?.assessment?.[type]?.map((rule: string, i: number) => (
                  <div key={i} className="flex gap-2 items-start">
                    <Textarea className="min-h-[60px]" value={rule} onChange={evt => {
                      const newR = [...data.assessment[type]];
                      newR[i] = evt.target.value;
                      updateNested("assessment", type, newR);
                    }} />
                    <Button variant="ghost" size="icon" onClick={() => {
                      const newR = [...data.assessment[type]];
                      newR.splice(i, 1);
                      updateNested("assessment", type, newR);
                    }}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                  </div>
                ))}
              </div>
            ))}
          </TabsContent>

        </Tabs>
      </Card>
    </div>
  );
}
