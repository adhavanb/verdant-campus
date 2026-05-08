import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";
import { LocationMap } from "@/components/ui/expand-map";
import { Link } from "react-router-dom";

const Footer = () => {
  const contact = {
    phone: "Office: 04285 298080",
    admission: "+91 95243 62293, +91 98429 98741",
    email: "deanjkkmcas@tnau.ac.in, jkkmcas@gmail.com",
    address: "Erode, Tamil Nadu",
    coordinates: "11.4589° N, 77.3486° E",
    map_url: "https://maps.app.goo.gl/h9RASaspNLeWhkx86"
  };

  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Vision & Mission", to: "/vision-mission" },
    { label: "Governance", to: "/governance" },
    { label: "Admissions", to: "/admissions" },
    { label: "Academics", to: "/academics" },
    { label: "Faculty", to: "/faculty" },
    { label: "Students", to: "/students" },
    { label: "Campus", to: "/campus" },
    { label: "Newsletter", to: "/newsletter" },
    { label: "Tender", to: "/tender" },
    { label: "Contact", to: "/contact" }
  ];

  return (
    <footer className="gradient-hero pt-20 pb-8">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1600px]">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 items-start">
          <div className="flex flex-col items-start max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-3xl leading-tight" style={{ color: "hsl(0,0%,100%)" }}>JKKM</h3>
                <p className="text-xs uppercase tracking-wider font-medium" style={{ color: "hsla(0,0%,100%,0.6)" }}>Agricultural Science</p>
              </div>
            </div>
            <p className="text-sm leading-loose max-w-lg text-left" style={{ color: "hsla(0,0%,100%,0.7)" }}>
              J.K.K. Munirajah College of Agricultural Science is accredited by the Indian Council of Agricultural Research and affiliated with Tamil Nadu Agricultural University.
              The college is committed to providing quality agricultural education, research, and practical training to nurture skilled agricultural professionals.With modern infrastructure, experienced faculty members, and
              innovative learning methods, the institution empowers students to
              contribute towards sustainable agriculture and rural development.

            </p>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <div>
              <h4 className="font-heading font-semibold mb-6 text-accent text-lg">
                Quick Links
              </h4>

              <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-accent"
                      style={{ color: "hsla(0,0%,100%,0.6)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-start lg:items-end">
            <div className="w-full max-w-sm">
              <h4 className="font-heading font-semibold mb-6 text-accent text-lg">Get In Touch</h4>
              <ul className="space-y-5">
                <li className="flex items-start gap-4 w-full">
                  <LocationMap location={contact.address} coordinates={contact.coordinates} href={contact.map_url} className="w-full" />
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-secondary shrink-0 mt-1" />
                  <div className="text-sm space-y-1" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                    {contact.phone.split(",").map((p) => <p key={p}>{p.trim()}</p>)}
                    {contact.admission.split(",").map((p) => <p key={p} className="font-medium text-secondary-foreground/80">{p.trim()}</p>)}
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-1" />
                  <div className="text-sm space-y-1" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                    {contact.email.split(",").map((e) => <p key={e} className="break-all">{e.trim()}</p>)}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t pt-6" style={{ borderColor: "hsla(0,0%,100%,0.1)" }}>
          <p className="text-center text-sm" style={{ color: "hsla(0,0%,100%,0.4)" }}>
            © {new Date().getFullYear()} J.K.K. Munirajah College of Agricultural Science. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
