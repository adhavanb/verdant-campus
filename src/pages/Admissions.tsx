import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Send, GraduationCap, Mail, Phone, MapPin, User, Calendar as CalIcon, School } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-contact.jpg";
import { API_BASE_URL } from "@/config";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  dob: z.string().trim().min(1, "Date of birth required"),
  gender: z.string().refine((v) => ["Male", "Female", "Other"].includes(v), "Select a gender"),
  email: z.string().trim().email("Invalid email").max(255),
  studentMobile: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Invalid mobile number"),
  fatherName: z.string().trim().min(2, "Father's name required").max(100),
  parentMobile: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Invalid mobile number"),
  address: z.string().trim().min(5, "Address is required").max(500),
  hscGroup: z.string().trim().min(1, "HSC group required").max(100),
  schoolName: z.string().trim().min(2, "School name required").max(200),
  hscMarks: z.coerce.number().min(0, "Marks must be ≥ 0").max(600, "Out of 600"),
  tnauReg: z.string().refine((v) => ["Yes", "No"].includes(v), "Select Yes or No"),
});

type FormState = z.input<typeof schema>;

const initial: FormState = {
  name: "", dob: "", gender: "" as any, email: "", studentMobile: "",
  fatherName: "", parentMobile: "", address: "", hscGroup: "", schoolName: "",
  hscMarks: "" as any, tnauReg: "" as any,
};

import MathCaptcha from "@/components/MathCaptcha";

export default function Admissions() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k as string]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaVerified) {
      toast.error("Please solve the math problem correctly");
      return;
    }

    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((iss) => { fieldErrors[iss.path[0] as string] = iss.message; });
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields");
      return;
    }
    
    setBusy(true);
    try {
      const response = await fetch(`${API_BASE_URL}/admission_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      
      if (data.status) {
        toast.success("Enquiry submitted! We'll contact you soon.");
        setForm(initial);
        setCaptchaVerified(false);
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to connect to the server.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHero
        slug="admissions"
        eyebrow="Admissions 2026 - 27"
        title="JKKMCAS Admission Enquiry."
        subtitle="B.Sc. (Hons.) Agriculture & B.Sc. (Hons.) Horticulture — submit the form and our admissions team will get in touch."
        image={heroImg}
        quickLinks={[
          { label: "Enquiry Form", href: "#form" },
          { label: "Programs", href: "#programs" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <section id="programs" className="container mx-auto px-6 lg:px-10 py-20">
        <SectionReveal stagger className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            { code: "B.Sc. (Hons.)", title: "Agriculture", desc: "4-year UG program with field practicums, research and rural attachments.", icon: GraduationCap },
            { code: "B.Sc. (Hons.)", title: "Horticulture", desc: "4-year UG program covering pomology, olericulture, plantation and floriculture.", icon: School },
          ].map((p) => (
            <div key={p.title} className="card-premium p-8 group">
              <div className="w-14 h-14 rounded-2xl bg-agri-soft flex items-center justify-center text-agri-leaf mb-6 group-hover:bg-agri-leaf group-hover:text-white transition-colors">
                <p.icon className="w-7 h-7" />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold text-agri-leaf mb-2">{p.code}</p>
              <h3 className="font-heading text-2xl font-bold text-agri-deep mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </SectionReveal>
      </section>

      <section id="form" className="container mx-auto px-6 lg:px-10 pb-24">
        <SectionReveal className="max-w-3xl mx-auto">
          <div className="card-premium p-8 lg:p-12 bg-white/80 backdrop-blur-sm">
            <div className="mb-8 pb-6 border-b border-border">
              <p className="text-xs uppercase tracking-widest font-bold text-agri-leaf mb-2">Admission Form</p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-agri-deep">JKKMCAS Admission Enquiry</h2>
              <p className="text-sm text-muted-foreground mt-2">B.Sc. (Hons.) Agriculture & B.Sc. (Hons.) Horticulture — 2026-27</p>
              <p className="text-[11px] text-rose-500 mt-3">* All fields marked with an asterisk are required.</p>
            </div>

            <form onSubmit={submit} className="space-y-6 md:space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field icon={User} label="Name *" error={errors.name}>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inp(errors.name)} placeholder="Full name" />
                </Field>
                <Field icon={CalIcon} label="Date of Birth *" error={errors.dob}>
                  <input type="date" value={form.dob} onChange={(e) => set("dob", e.target.value)} className={inp(errors.dob)} />
                </Field>
              </div>

              <Field label="Gender *" error={errors.gender}>
                <div className="flex gap-2 flex-wrap">
                  {(["Male", "Female", "Other"] as const).map((g) => (
                    <button key={g} type="button" onClick={() => set("gender", g)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${form.gender === g ? "bg-agri-deep text-white border-agri-deep" : "bg-white border-border hover:border-agri-leaf"}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field icon={Mail} label="E-Mail ID *" error={errors.email}>
                  <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inp(errors.email)} placeholder="you@example.com" />
                </Field>
                <Field icon={Phone} label="Mobile Number (Student) *" error={errors.studentMobile}>
                  <input value={form.studentMobile} onChange={(e) => set("studentMobile", e.target.value)} className={inp(errors.studentMobile)} placeholder="+91 ..." />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field icon={User} label="Father's Name *" error={errors.fatherName}>
                  <input value={form.fatherName} onChange={(e) => set("fatherName", e.target.value)} className={inp(errors.fatherName)} placeholder="Full name" />
                </Field>
                <Field icon={Phone} label="Mobile Number (Parent) *" error={errors.parentMobile}>
                  <input value={form.parentMobile} onChange={(e) => set("parentMobile", e.target.value)} className={inp(errors.parentMobile)} placeholder="+91 ..." />
                </Field>
              </div>

              <Field icon={MapPin} label="Address *" error={errors.address}>
                <textarea rows={3} value={form.address} onChange={(e) => set("address", e.target.value)} className={`${inp(errors.address)} resize-none`} placeholder="Door no, street, town, district, pincode" />
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Group Studied in HSC *" error={errors.hscGroup}>
                  <input value={form.hscGroup} onChange={(e) => set("hscGroup", e.target.value)} className={inp(errors.hscGroup)} placeholder="e.g. Bio-Maths, Bio-Botany, Computer Science" />
                </Field>
                <Field icon={School} label="Name of School & Place *" error={errors.schoolName}>
                  <input value={form.schoolName} onChange={(e) => set("schoolName", e.target.value)} className={inp(errors.schoolName)} placeholder="School name, town" />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Marks obtained in +2 (out of 600) *" error={errors.hscMarks}>
                  <input type="number" min={0} max={600} value={form.hscMarks as any} onChange={(e) => set("hscMarks", e.target.value as any)} className={inp(errors.hscMarks)} placeholder="0 - 600" />
                </Field>
                <Field label="TNAU Online Registration *" error={errors.tnauReg}>
                  <div className="flex gap-2">
                    {(["Yes", "No"] as const).map((v) => (
                      <button key={v} type="button" onClick={() => set("tnauReg", v)}
                        className={`flex-1 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${form.tnauReg === v ? "bg-agri-deep text-white border-agri-deep" : "bg-white border-border hover:border-agri-leaf"}`}>
                        {v}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>

              <MathCaptcha onVerify={setCaptchaVerified} className="max-w-[200px]" />

              <button type="submit" disabled={busy}
                className="btn-primary-glow w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold disabled:opacity-60 shadow-lg shadow-agri-deep/10 mt-2">
                {busy ? "Submitting..." : "Submit Enquiry"} <Send className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-muted-foreground">A copy of your responses will be emailed to the address you provided.</p>
            </form>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}

const inp = (err?: string) =>
  `w-full px-4 py-3 rounded-xl border bg-white focus:ring-2 focus:ring-agri-leaf/10 transition outline-none text-sm ${err ? "border-rose-400 focus:border-rose-500" : "border-border focus:border-agri-leaf"}`;

function Field({ icon: Icon, label, error, children }: { icon?: any; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[13px] md:text-xs font-semibold text-agri-deep mb-1.5">
        {Icon && <Icon className="w-3.5 h-3.5 text-agri-leaf" />} {label}
      </label>
      {children}
      {error && <p className="text-[11px] text-rose-500 mt-1">{error}</p>}
    </div>
  );
}
