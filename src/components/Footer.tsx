import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  ["Home", "Admission", "Facilities", "Gallery", "Contact"],
];

const Footer = () => (
  <footer className="gradient-hero pt-20 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-secondary-foreground" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg" style={{ color: "hsl(0,0%,100%)" }}>JKKMCAS</h3>
              <p className="text-xs" style={{ color: "hsla(0,0%,100%,0.6)" }}>Agricultural Science</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "hsla(0,0%,100%,0.6)" }}>
            J.K.K. Munirajah College of Agricultural Science — Accredited by Indian Council of Agricultural Research, New Delhi. Affiliated to Tamil Nadu Agricultural University, Coimbatore.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-5 text-accent">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks[0].map((link) => (
              <li key={link}>
                <a href="#" className="underline-hover text-sm transition-colors duration-200" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-5 text-accent">Get In Touch</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
              <span className="text-sm" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                J.K.K Munirajah College of Agricultural Science, TN Palayam, Gobichettipalayam (TK), Erode – 638 506, Tamil Nadu, INDIA.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div className="text-sm" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                <p>Office: 04285 298080</p>
                <p>Admission: +91 95243 62293</p>
                <p>+91 98429 98741</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <div className="text-sm" style={{ color: "hsla(0,0%,100%,0.6)" }}>
                <p>deanjkkmcas@tnau.ac.in</p>
                <p>jkkmcas@gmail.com</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t pt-6" style={{ borderColor: "hsla(0,0%,100%,0.1)" }}>
        <p className="text-center text-sm" style={{ color: "hsla(0,0%,100%,0.4)" }}>
          © 2025 J.K.K. Munirajah College of Agricultural Science. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
