import { useState } from "react";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-contact.jpg";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { LocationMap } from "@/components/ui/expand-map";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Thanks — we'll be in touch.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's start a conversation."
        subtitle="Whether it's an admission enquiry, a partnership proposal or a campus visit — we'd love to hear from you."
        image={heroImg}
        quickLinks={[
          { label: "Enquiry Form", href: "#form" },
          { label: "Phone & Email", href: "#details" },
          { label: "Visit Campus", href: "#address" },
        ]}
      />

      <section className="container mx-auto px-6 lg:px-10 py-24 grid lg:grid-cols-2 gap-12">
        <SectionReveal className="space-y-6">
          <h2 className="font-heading text-4xl font-bold text-agri-deep">Get in touch</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <Phone className="w-5 h-5 text-agri-leaf mt-1" />
              <div>
                <p className="font-semibold text-agri-deep">Phone</p>
                <p className="text-muted-foreground text-sm">04285 298080 · +91 95243 62293</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Mail className="w-5 h-5 text-agri-leaf mt-1" />
              <div>
                <p className="font-semibold text-agri-deep">Email</p>
                <p className="text-muted-foreground text-sm">deanjkkmcas@tnau.ac.in · jkkmcas@gmail.com</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <MapPin className="w-5 h-5 text-agri-leaf mt-1" />
              <div>
                <p className="font-semibold text-agri-deep">Address</p>
                <p className="text-muted-foreground text-sm">
                  J.K.K Munirajah College of Agricultural Science,<br />
                  TN Palayam, Gobichettipalayam (TK),<br />
                  Erode 638 506, Tamil Nadu, India.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <LocationMap 
              location="Erode, Tamil Nadu" 
              coordinates="11.4589° N, 77.3486° E" 
              href="https://maps.app.goo.gl/h9RASaspNLeWhkx86"
              className="w-full max-w-md" 
            />
          </div>
        </SectionReveal>

        <SectionReveal>
          <form
            onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch."); }}
            className="card-premium p-8 space-y-5"
          >
            <h3 className="font-heading font-bold text-2xl text-agri-deep">Enquiry</h3>
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-agri-leaf focus:outline-none focus:ring-2 focus:ring-agri-leaf/20 transition"
            />
            <input
              required
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-agri-leaf focus:outline-none focus:ring-2 focus:ring-agri-leaf/20 transition"
            />
            <textarea
              required
              rows={5}
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-agri-leaf focus:outline-none focus:ring-2 focus:ring-agri-leaf/20 transition resize-none"
            />
            <button
              type="submit"
              className="btn-primary-glow inline-flex items-center gap-2"
            >
              Send message <Send className="w-4 h-4" />
            </button>
          </form>
        </SectionReveal>
      </section>
    </>
  );
};

export default Contact;
