import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-contact.jpg";
import { Phone, Mail, MapPin, Send, GraduationCap, ArrowRight } from "lucide-react";
import { LocationMap } from "@/components/ui/expand-map";
import { toast } from "sonner";
import { contactData } from "@/data/siteData";
import { API_BASE_URL } from "@/config";
import MathCaptcha from "@/components/MathCaptcha";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaVerified) {
      toast.error("Please solve the math problem correctly");
      return;
    }

    setBusy(true);
    
    try {
      const res = await fetch(`${API_BASE_URL}/contact_api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      
      if (data.status === "success") {
        toast.success("Thanks — we'll be in touch.");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
        setCaptchaVerified(false);
      } else {
        toast.error(data.message || "Something went wrong.");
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
        slug="contact"
        eyebrow="Contact Us"
        title="Let's start a conversation."
        subtitle="Whether it's an admission enquiry, a partnership proposal or a campus visit — we'd love to hear from you."
        image={heroImg}
        quickLinks={[
          { label: "Admission Enquiry", href: "/admissions" },
          { label: "Enquiry Form", href: "#form" },
          { label: "Phone & Email", href: "#details" },
          { label: "Visit Campus", href: "#address" },
        ]} />
      <section id="details" className="container mx-auto px-6 lg:px-10 py-12 md:py-24 grid lg:grid-cols-2 gap-16">
        <SectionReveal className="space-y-8">
          <div>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-agri-deep mb-4">Get in touch</h2>
            <p className="text-muted-foreground">Our administrative team is here to assist you with any questions.</p>
          </div>
          
          <div className="space-y-6">
            <div className="flex gap-4 items-start group">
              <div className="w-10 h-10 rounded-xl bg-agri-soft flex items-center justify-center text-agri-green group-hover:bg-agri-green group-hover:text-white transition-all shadow-sm">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-agri-deep">Office Contact</p>
                <p className="text-muted-foreground text-sm">{contactData.office}</p>
              </div>
            </div>

            <div className="flex gap-4 items-start group">
              <div className="w-10 h-10 rounded-xl bg-agri-yellow/20 flex items-center justify-center text-agri-yellow group-hover:bg-agri-yellow group-hover:text-white transition-all shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-agri-deep">For Admission</p>
                <div className="text-muted-foreground text-sm flex flex-col">
                  {contactData.admission.map((num, i) => <span key={i}>{num}</span>)}
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start group">
              <div className="w-10 h-10 rounded-xl bg-agri-soft flex items-center justify-center text-agri-green group-hover:bg-agri-green group-hover:text-white transition-all shadow-sm">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-agri-deep">Email Address</p>
                <div className="text-muted-foreground text-sm flex flex-col">
                  {contactData.emails.map((email, i) => <span key={i}>{email}</span>)}
                </div>
              </div>
            </div>

            <div id="address" className="flex gap-4 items-start group">
              <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-all shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-agri-deep">Campus Address</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {contactData.address.line1}<br />
                  {contactData.address.line2}<br />
                  {contactData.address.line3}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <LocationMap 
              location="TN Palayam, Erode" 
              coordinates="11.4589° N, 77.3486° E" 
              href="https://maps.app.goo.gl/h9RASaspNLeWhkx86" 
              className="w-full rounded-2xl shadow-xl border border-border" 
            />
          </div>
        </SectionReveal>

        <div id="form">
        <SectionReveal>
          <Link to="/admissions" className="block mb-6 p-5 rounded-2xl bg-gradient-to-r from-agri-deep to-agri-primary text-white shadow-lg hover:shadow-xl transition-all group">
            <p className="text-[10px] uppercase tracking-widest font-bold text-agri-leaf/80 mb-1">Admissions 2026 - 27</p>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h4 className="font-heading font-bold text-lg leading-tight">Apply for B.Sc. (Hons.) Agriculture / Horticulture</h4>
                <p className="text-xs text-white/70 mt-0.5">Fill out our dedicated admission enquiry form.</p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          <form onSubmit={submit} className="card-premium p-8 lg:p-10 space-y-5 bg-white/50 backdrop-blur-sm border-agri-soft/30">
            <div className="mb-6">
              <h3 className="font-heading font-bold text-xl text-agri-deep">Send an Enquiry</h3>
              <p className="text-xs text-muted-foreground mt-1">Please include as much detail as possible.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-agri-leaf focus:ring-2 focus:ring-agri-leaf/10 transition outline-none" />
              <input required type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-agri-leaf focus:ring-2 focus:ring-agri-leaf/10 transition outline-none" />
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-agri-leaf focus:ring-2 focus:ring-agri-leaf/10 transition outline-none" />
              <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-agri-leaf focus:ring-2 focus:ring-agri-leaf/10 transition outline-none" />
            </div>

            <textarea required rows={5} placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-agri-leaf focus:ring-2 focus:ring-agri-leaf/10 transition outline-none resize-none" />
            
            <MathCaptcha onVerify={setCaptchaVerified} className="max-w-[200px]" />
            
            <button type="submit" disabled={busy} className="btn-primary-glow w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold disabled:opacity-60 shadow-lg shadow-agri-deep/10">
              {busy ? "Sending..." : "Submit Enquiry"} <Send className="w-4 h-4" />
            </button>
          </form>
        </SectionReveal>
        </div>
      </section>
    </>
  );
};

export default Contact;
