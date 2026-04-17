import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { z } from "zod";
import { X, Check, Loader2, Calendar, Mail, Phone, User, MapPin, GraduationCap, MessageSquare, Leaf } from "lucide-react";
import { toast } from "@/hooks/use-toast";

// ─── Global open hook ────────────────────────────────────────────────────────
const OPEN_EVT = "apply-modal:open";
export const openApplyModal = () => window.dispatchEvent(new Event(OPEN_EVT));

// ─── Validation schema ───────────────────────────────────────────────────────
const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  fatherName: z.string().trim().min(2, "Father's name is required").max(100),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"] as const, { required_error: "Select gender" }),
  registerNumber: z.string().trim().max(50).optional().or(z.literal("")),
  email: z.string().trim().email("Invalid email").max(255),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile"),
  parentMobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit number"),
  community: z.string().min(1, "Select community"),
  firstGraduate: z.boolean(),
  address: z.string().trim().min(5, "Address is too short").max(500),
  city: z.string().trim().min(2).max(100),
  district: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  course: z.string().min(1, "Select a course"),
  comments: z.string().trim().max(1000).optional().or(z.literal("")),
});

type FormState = z.infer<typeof schema>;

const COURSES = [
  "B.Sc. (Hons.) Agriculture",
  "B.Sc. (Hons.) Horticulture",
  "M.Sc. Agronomy",
  "M.Sc. Plant Pathology",
  "M.Sc. Horticulture",
];
const COMMUNITIES = ["OC", "BC", "MBC", "SC", "ST", "Others"];

const initial: FormState = {
  name: "", fatherName: "", dob: "", gender: "male" as const,
  registerNumber: "", email: "", mobile: "", parentMobile: "",
  community: "", firstGraduate: false, address: "", city: "",
  district: "", state: "Tamil Nadu", course: "", comments: "",
};

// ─── Floating-label Input ────────────────────────────────────────────────────
const Field = ({
  label, name, value, onChange, type = "text", icon: Icon, error, required,
}: {
  label: string; name: string; value: string;
  onChange: (v: string) => void; type?: string; icon?: any;
  error?: string; required?: boolean;
}) => (
  <div className="relative group">
    <div className="relative">
      {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-700/50 group-focus-within:text-emerald-600 transition-colors pointer-events-none z-10" />}
      <input
        id={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        className={`peer w-full ${Icon ? "pl-10" : "pl-4"} pr-4 pt-5 pb-2 rounded-xl bg-white/70 backdrop-blur-sm border ${error ? "border-red-400/70" : "border-emerald-900/10"} focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/15 outline-none text-sm text-emerald-950 transition-all duration-300 placeholder-transparent`}
      />
      <label
        htmlFor={name}
        className={`absolute ${Icon ? "left-10" : "left-4"} top-1/2 -translate-y-1/2 text-xs text-emerald-900/50 pointer-events-none transition-all duration-200 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:text-emerald-700 peer-focus:font-semibold ${value ? "!top-2 !translate-y-0 !text-[10px] !text-emerald-700 !font-semibold" : ""}`}
      >
        {label}{required && " *"}
      </label>
    </div>
    {error && <p className="text-[11px] text-red-500 mt-1 ml-1">{error}</p>}
  </div>
);

// ─── Main Modal ──────────────────────────────────────────────────────────────
const ApplyModal = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const fieldsRef = useRef<HTMLFormElement>(null);

  // Listen to global open event
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener(OPEN_EVT, h);
    return () => window.removeEventListener(OPEN_EVT, h);
  }, []);

  // Lock scroll + ESC close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", esc); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Open animation
  useEffect(() => {
    if (!open || !cardRef.current || !overlayRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
      gsap.fromTo(cardRef.current,
        { opacity: 0, scale: 0.85, y: 30, filter: "blur(10px)" },
        { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "expo.out" });
      const items = fieldsRef.current?.querySelectorAll<HTMLElement>("[data-field]");
      if (items?.length) {
        gsap.fromTo(items,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, delay: 0.2, ease: "power3.out" });
      }
    });
    return () => ctx.revert();
  }, [open]);

  const handleClose = () => {
    if (!cardRef.current || !overlayRef.current) { setOpen(false); return; }
    gsap.to(cardRef.current, { opacity: 0, scale: 0.9, y: 20, duration: 0.3, ease: "power2.in" });
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, ease: "power2.in",
      onComplete: () => { setOpen(false); setSuccess(false); setErrors({}); }
    });
  };

  const upd = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((er) => { errs[er.path[0] as string] = er.message; });
      setErrors(errs);
      toast({ title: "Please fix the errors", description: "Some fields need your attention.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSuccess(true);
    toast({ title: "Application received!", description: "Our admissions team will contact you shortly." });
    setTimeout(() => { setForm(initial); handleClose(); }, 2200);
  };

  // Progress = filled required fields ratio
  const required = ["name","fatherName","dob","email","mobile","parentMobile","community","address","city","district","state","course"];
  const filled = required.filter((k) => String((form as any)[k] || "").length > 0).length;
  const progress = Math.round((filled / required.length) * 100);

  if (!open) return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-3 sm:p-6 bg-emerald-950/60 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      {/* floating leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <Leaf
            key={i}
            className="absolute text-emerald-400/20"
            style={{
              left: `${(i * 13) % 100}%`,
              top: `${(i * 23) % 100}%`,
              width: 24 + (i % 3) * 12,
              height: 24 + (i % 3) * 12,
              animation: `float-leaf ${8 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.6}s`,
              transform: `rotate(${i * 45}deg)`,
            }}
          />
        ))}
      </div>

      <div
        ref={cardRef}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-3xl border border-white/30 shadow-[0_30px_90px_-20px_rgba(15,61,46,0.6)]"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(220,252,231,0.75) 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
        }}
      >
        {/* Top progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-900/10 z-10">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-yellow-400 to-emerald-600 transition-all duration-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Header */}
        <div className="relative px-6 sm:px-8 pt-6 pb-4 border-b border-emerald-900/10 bg-gradient-to-r from-emerald-50/60 to-transparent">
          <button
            onClick={handleClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 hover:bg-white border border-emerald-900/10 flex items-center justify-center text-emerald-900 hover:text-red-500 hover:rotate-90 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center shadow-lg">
              <GraduationCap className="w-5 h-5 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-emerald-950 tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Apply to JKKMCAS
              </h2>
              <p className="text-xs text-emerald-800/70 mt-0.5">
                {progress}% complete · It only takes a couple of minutes
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto max-h-[calc(92vh-180px)] px-6 sm:px-8 py-6 custom-scroll">
          {success ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-[0_10px_40px_rgba(34,197,94,0.4)] animate-scale-in">
                <Check className="w-10 h-10 text-white" strokeWidth={3} />
              </div>
              <h3 className="mt-6 text-2xl font-black text-emerald-950">Application Submitted!</h3>
              <p className="mt-2 text-sm text-emerald-800/70 max-w-md">
                Thank you for applying. Our admissions team will reach out within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} ref={fieldsRef} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div data-field><Field label="Full Name" name="name" icon={User} value={form.name} onChange={(v) => upd("name", v)} error={errors.name} required /></div>
              <div data-field><Field label="Father's Name" name="fatherName" icon={User} value={form.fatherName} onChange={(v) => upd("fatherName", v)} error={errors.fatherName} required /></div>

              <div data-field><Field label="Date of Birth" name="dob" type="date" icon={Calendar} value={form.dob} onChange={(v) => upd("dob", v)} error={errors.dob} required /></div>

              <div data-field>
                <p className="text-[10px] font-semibold text-emerald-700 mb-1.5 ml-1">GENDER *</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["male","female","other"] as const).map((g) => (
                    <button
                      key={g} type="button" onClick={() => upd("gender", g)}
                      className={`py-2.5 rounded-xl text-xs font-semibold capitalize border transition-all ${form.gender === g ? "bg-gradient-to-br from-emerald-600 to-emerald-800 text-white border-emerald-700 shadow-lg shadow-emerald-500/30 scale-[1.02]" : "bg-white/70 text-emerald-900 border-emerald-900/10 hover:bg-white"}`}
                    >{g}</button>
                  ))}
                </div>
              </div>

              <div data-field><Field label="Register Number" name="registerNumber" value={form.registerNumber || ""} onChange={(v) => upd("registerNumber", v)} /></div>
              <div data-field><Field label="Email" name="email" type="email" icon={Mail} value={form.email} onChange={(v) => upd("email", v)} error={errors.email} required /></div>

              <div data-field><Field label="Mobile Number" name="mobile" icon={Phone} value={form.mobile} onChange={(v) => upd("mobile", v.replace(/\D/g, "").slice(0,10))} error={errors.mobile} required /></div>
              <div data-field><Field label="Parent Mobile" name="parentMobile" icon={Phone} value={form.parentMobile} onChange={(v) => upd("parentMobile", v.replace(/\D/g, "").slice(0,10))} error={errors.parentMobile} required /></div>

              <div data-field>
                <div className="relative">
                  <select
                    value={form.community}
                    onChange={(e) => upd("community", e.target.value)}
                    className={`w-full px-4 pt-5 pb-2 rounded-xl bg-white/70 backdrop-blur-sm border ${errors.community ? "border-red-400/70" : "border-emerald-900/10"} focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none text-sm text-emerald-950 transition-all appearance-none`}
                  >
                    <option value="">Select community</option>
                    {COMMUNITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <label className="absolute left-4 top-2 text-[10px] font-semibold text-emerald-700 pointer-events-none">COMMUNITY *</label>
                </div>
                {errors.community && <p className="text-[11px] text-red-500 mt-1 ml-1">{errors.community}</p>}
              </div>

              <div data-field>
                <p className="text-[10px] font-semibold text-emerald-700 mb-1.5 ml-1">FIRST GRADUATE</p>
                <button
                  type="button"
                  onClick={() => upd("firstGraduate", !form.firstGraduate)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all ${form.firstGraduate ? "bg-gradient-to-br from-emerald-600 to-emerald-800 text-white border-emerald-700 shadow-lg shadow-emerald-500/30" : "bg-white/70 text-emerald-900 border-emerald-900/10"}`}
                >
                  <span className="text-sm font-semibold">{form.firstGraduate ? "Yes" : "No"}</span>
                  <span className={`relative w-11 h-6 rounded-full transition-colors ${form.firstGraduate ? "bg-yellow-400" : "bg-emerald-900/20"}`}>
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all ${form.firstGraduate ? "left-[22px]" : "left-0.5"}`} />
                  </span>
                </button>
              </div>

              <div data-field className="md:col-span-2">
                <div className="relative">
                  <textarea
                    value={form.address}
                    onChange={(e) => upd("address", e.target.value)}
                    placeholder=" "
                    rows={2}
                    className={`peer w-full pl-10 pr-4 pt-5 pb-2 rounded-xl bg-white/70 backdrop-blur-sm border ${errors.address ? "border-red-400/70" : "border-emerald-900/10"} focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/15 outline-none text-sm text-emerald-950 transition-all resize-none placeholder-transparent`}
                  />
                  <MapPin className="absolute left-3.5 top-5 w-4 h-4 text-emerald-700/50" />
                  <label className={`absolute left-10 top-5 text-xs text-emerald-900/50 pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-emerald-700 peer-focus:font-semibold ${form.address ? "!top-2 !text-[10px] !text-emerald-700 !font-semibold" : ""}`}>
                    Address *
                  </label>
                </div>
                {errors.address && <p className="text-[11px] text-red-500 mt-1 ml-1">{errors.address}</p>}
              </div>

              <div data-field><Field label="City / Town" name="city" value={form.city} onChange={(v) => upd("city", v)} error={errors.city} required /></div>
              <div data-field><Field label="District" name="district" value={form.district} onChange={(v) => upd("district", v)} error={errors.district} required /></div>
              <div data-field><Field label="State" name="state" value={form.state} onChange={(v) => upd("state", v)} error={errors.state} required /></div>

              <div data-field>
                <div className="relative">
                  <select
                    value={form.course}
                    onChange={(e) => upd("course", e.target.value)}
                    className={`w-full px-4 pt-5 pb-2 rounded-xl bg-white/70 backdrop-blur-sm border ${errors.course ? "border-red-400/70" : "border-emerald-900/10"} focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none text-sm text-emerald-950 transition-all appearance-none`}
                  >
                    <option value="">Select a course</option>
                    {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <label className="absolute left-4 top-2 text-[10px] font-semibold text-emerald-700 pointer-events-none">COURSE *</label>
                </div>
                {errors.course && <p className="text-[11px] text-red-500 mt-1 ml-1">{errors.course}</p>}
              </div>

              <div data-field className="md:col-span-2">
                <div className="relative">
                  <textarea
                    value={form.comments || ""}
                    onChange={(e) => upd("comments", e.target.value)}
                    placeholder=" "
                    rows={2}
                    className="peer w-full pl-10 pr-4 pt-5 pb-2 rounded-xl bg-white/70 backdrop-blur-sm border border-emerald-900/10 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/15 outline-none text-sm text-emerald-950 transition-all resize-none placeholder-transparent"
                  />
                  <MessageSquare className="absolute left-3.5 top-5 w-4 h-4 text-emerald-700/50" />
                  <label className={`absolute left-10 top-5 text-xs text-emerald-900/50 pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-emerald-700 peer-focus:font-semibold ${form.comments ? "!top-2 !text-[10px] !text-emerald-700 !font-semibold" : ""}`}>
                    Other Comments (optional)
                  </label>
                </div>
              </div>

              <div data-field className="md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-3 rounded-xl bg-white/70 border border-emerald-900/10 text-emerald-900 text-sm font-semibold hover:bg-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 relative overflow-hidden px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-800 text-white text-sm font-bold shadow-[0_10px_30px_-5px_rgba(34,197,94,0.5)] hover:shadow-[0_15px_40px_-5px_rgba(34,197,94,0.7)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/30 to-yellow-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative flex items-center justify-center gap-2">
                    {submitting ? (<><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</>) : (<>Submit Application <Check className="w-4 h-4" /></>)}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes float-leaf {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(20deg); }
        }
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: rgba(15, 61, 46, 0.25); border-radius: 3px; }
      `}</style>
    </div>,
    document.body
  );
};

export default ApplyModal;
