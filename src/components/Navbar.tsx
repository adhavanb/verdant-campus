import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, GraduationCap } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  {
    label: "About Us",
    children: [
      { label: "Founder & Trustee", href: "#about" },
      { label: "Vision & Mission", href: "#about" },
      { label: "Approval Orders", href: "#about" },
      { label: "Chairperson Message", href: "#about" },
      { label: "Secretary Message", href: "#about" },
      { label: "Principal Message", href: "#about" },
      {
        label: "Governance",
        href: "#about",
        children: [
          { label: "Advisory Committee", href: "#about" },
          { label: "Governing Council", href: "#about" },
          { label: "Board of Studies", href: "#about" },
          { label: "Prevention of Women Sexual Harassment Committee", href: "#about" },
        ],
      },
    ],
  },
  {
    label: "Academics",
    children: [
      {
        label: "Department",
        href: "#departments",
        children: [
          { label: "Crop Management", href: "#departments" },
          { label: "Crop Improvement", href: "#departments" },
          { label: "Crop Protection", href: "#departments" },
          { label: "Horticulture", href: "#departments" },
          { label: "Social Science", href: "#departments" },
        ],
      },
      { label: "Admission", href: "#academics" },
      { label: "Syllabus", href: "#academics" },
      { label: "Exam Cell", href: "#academics" },
      { label: "Co-curricular", href: "#academics" },
    ],
  },
  {
    label: "Faculty",
    children: [
      { label: "Profile", href: "#faculty" },
      { label: "Publication", href: "#faculty" },
    ],
  },
  {
    label: "Students Corner",
    children: [
      { label: "Placement Cell", href: "#students" },
      { label: "Scholarship", href: "#students" },
      { label: "Anti-Ragging", href: "#students" },
      { label: "Ward Counseling", href: "#students" },
      { label: "Study Link", href: "#students" },
      { label: "Feedback", href: "#students" },
    ],
  },
  { label: "Newsletter", href: "#newsletter" },
  {
    label: "Campus Life",
    children: [
      { label: "Facilities", href: "#infrastructure" },
      { label: "Activities", href: "#campus" },
      { label: "JKKMCAS in Media", href: "#campus" },
      { label: "Videos", href: "#campus" },
    ],
  },
  { label: "Tender", href: "#tender" },
  { label: "Contact Us", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-panel shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <img
          src="/AgriLogo.png"
          alt="JKKMCAS Logo"
          className="w-14 h-14 object-contain rounded-full"
          />
          <div className="hidden sm:block">
            <h1 className="font-heading font-bold text-lg leading-tight text-primary">
              JKKMCAS
            </h1>
            <p className="text-xs text-muted-foreground">Agricultural Science</p>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a
                href={item.href || "#"}
                className={`underline-hover flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                  scrolled ? "text-foreground hover:text-secondary" : "text-primary-foreground hover:text-accent"
                }`}
              >
                {item.label}
                {item.children && <ChevronDown className="w-3.5 h-3.5" />}
              </a>

              <AnimatePresence>
                {item.children && activeDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-1 w-56 glass-panel rounded-xl overflow-hidden"
                  >
                    {item.children.map((child, i) => (
                      <motion.a
                        key={child.label}
                        href={child.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-secondary/10 hover:text-secondary transition-colors duration-200"
                      >
                        {child.label}
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <button
          className="lg:hidden p-2 rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className={`w-6 h-6 ${scrolled ? "text-foreground" : "text-primary-foreground"}`} />
          ) : (
            <Menu className={`w-6 h-6 ${scrolled ? "text-foreground" : "text-primary-foreground"}`} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed inset-0 top-0 glass-dark z-40 overflow-y-auto pt-20"
          >
            <div className="container mx-auto px-6 py-8 space-y-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  {item.children ? (
                    <details className="group">
                      <summary className="flex items-center justify-between py-3 text-lg font-heading font-semibold text-primary-foreground cursor-pointer">
                        {item.label}
                        <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="pl-4 space-y-1">
                        {item.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-lg font-heading font-semibold text-primary-foreground"
                    >
                      {item.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
