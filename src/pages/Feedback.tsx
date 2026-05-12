import { useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-contact.jpg";
import { Send, UserCircle, MessageSquare, Mail, CheckCircle2, User, RefreshCcw } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL } from "@/config";

const userTypes = ["Students", "Parents", "Alumni", "Teachers", "Entrepreneurs"];

import MathCaptcha from "@/components/MathCaptcha";

const Feedback = () => {
  const [form, setForm] = useState({ userType: "", email: "", comments: "" });
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaVerified) {
      toast.error("Please solve the math problem correctly");
      return;
    }

    if (!form.userType) {
      toast.error("Please select who you are.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE_URL}/feedback_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.status) {
        setSubmitted(true);
        toast.success(data.message);
        setCaptchaVerified(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to connect to the server.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-[#f8fafc]">
      <PageHero slug="feedback" />

      <section className="relative py-24 px-6 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-agri-soft/20 rounded-full blur-3xl -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-50 rounded-full blur-3xl -ml-48 -mb-48" />

        <div className="container mx-auto max-w-3xl relative z-10">
          <SectionReveal>
            {submitted ? (
              <div className="bg-white rounded-[32px] p-12 text-center space-y-6 shadow-2xl shadow-agri-deep/5 border border-slate-100">
                <div className="w-24 h-24 bg-agri-soft text-agri-green rounded-full flex items-center justify-center mx-auto shadow-inner mb-2">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h2 className="text-4xl font-bold text-agri-deep tracking-tight">Thank You!</h2>
                <p className="text-slate-600 text-lg max-w-md mx-auto leading-relaxed">
                  Your feedback has been received and will be reviewed by our administration to improve our services.
                </p>
                <button 
                  onClick={() => { setSubmitted(false); setForm({ userType: "", email: "", comments: "" }); }}
                  className="btn-primary-glow px-10 py-4 rounded-2xl font-bold"
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-[32px] shadow-2xl shadow-agri-deep/10 border border-slate-100 overflow-hidden">
                {/* Header Strip */}
                <div className="bg-agri-deep p-10 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <MessageSquare className="w-32 h-32 rotate-12" />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Common Feedback</h3>
                  <p className="text-agri-soft text-sm leading-relaxed opacity-90 max-w-xl font-medium">
                    J.K.K.MUNIRAJAH COLLEGE OF AGRICULTURAL SCIENCE (Affiliated to Tamil Nadu Agricultural University), T.N.Palayam – 638 506, Gobi (Tk), Erode (Dt)
                  </p>
                </div>

                <div className="p-8 lg:p-12 space-y-10">
                  <form onSubmit={submit} className="space-y-10">
                    <div className="space-y-5">
                      <label className="flex items-center gap-2.5 text-sm font-black text-slate-800 uppercase tracking-widest">
                        <UserCircle className="w-4 h-4 text-agri-leaf" />
                        Select I am <span className="text-rose-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {userTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, userType: type })}
                            className={`px-4 py-3.5 rounded-2xl text-xs font-bold border transition-all ${
                              form.userType === type 
                                ? "bg-agri-deep text-white border-agri-deep shadow-lg scale-105" 
                                : "bg-white border-slate-200 text-slate-500 hover:border-agri-leaf hover:bg-agri-soft/5"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-5">
                      <label className="flex items-center gap-2.5 text-sm font-black text-slate-800 uppercase tracking-widest">
                        <Mail className="w-4 h-4 text-agri-leaf" />
                        Your Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your email for follow-up"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-6 py-4.5 rounded-2xl border border-slate-200 bg-white focus:border-agri-leaf focus:ring-4 focus:ring-agri-leaf/5 transition outline-none shadow-sm"
                      />
                    </div>

                    <div className="space-y-5">
                      <label className="flex items-center gap-2.5 text-sm font-black text-slate-800 uppercase tracking-widest">
                        <MessageSquare className="w-4 h-4 text-agri-leaf" />
                        Comments Area <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={6}
                        placeholder="Please type your detailed feedback here..."
                        value={form.comments}
                        onChange={(e) => setForm({ ...form, comments: e.target.value })}
                        className="w-full px-6 py-5 rounded-3xl border border-slate-200 bg-white focus:border-agri-leaf focus:ring-4 focus:ring-agri-leaf/5 transition outline-none resize-none shadow-sm min-h-[180px]"
                      />
                    </div>

                    <MathCaptcha onVerify={setCaptchaVerified} className="max-w-[240px]" />

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={busy}
                        className="btn-primary-glow w-full py-5 rounded-[20px] flex items-center justify-center gap-3 font-bold text-lg disabled:opacity-60 transition-all active:scale-95 shadow-xl shadow-agri-deep/10"
                      >
                        {busy ? "Sending..." : "Submit Feedback"}
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default Feedback;
