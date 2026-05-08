import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Nav data: route-based ────────────────────────────────────────────────────
type NavChild = { label: string; to?: string; children?: NavChild[] };
type NavItem = { label: string; to?: string; children?: NavChild[] };

const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "Founder & Trustee", to: "/about#founder-trustee" },
      { label: "Vision & Mission", to: "/vision-mission" },
      { label: "Approval Orders", to: "/approval-orders" },
      { label: "Chairperson Message", to: "/about#chairperson-message" },
      { label: "Secretary Message", to: "/about#secretary-message" },
      { label: "Principal Message", to: "/about#principal-message" },
      { label: "Governance", to: "/governance" },
    ],
  },
  {
    label: "Academics",
    to: "/academics",
    children: [
      {
        label: "Department",
        to: "/academics",
        children: [
          { label: "Crop Management", to: "/academics/departments/crop-management" },
          { label: "Crop Improvement", to: "/academics/departments/crop-improvement" },
          { label: "Crop Protection", to: "/academics/departments/crop-protection" },
          { label: "Horticulture", to: "/academics/departments/horticulture" },
          { label: "Social Science", to: "/academics/departments/social-science" },
        ],
      },
      { label: "Admission", to: "/academics#admission" },
      { label: "Syllabus", to: "/academics#syllabus" },
      { label: "Exam Cell", to: "/academics#exam" },
      { label: "Co-curricular", to: "/academics/co-curricular" },
    ],
  },
  {
    label: "Faculty",
    to: "/faculty",
    children: [
      { label: "Profile", to: "/faculty#profiles" },
      { label: "Publication", to: "/faculty#publications" },
    ],
  },
  {
    label: "Students",
    to: "/students",
    children: [
      { label: "Placement Cell", to: "/students#placement" },
      { label: "Scholarship", to: "/students#scholarship" },
      { label: "Anti-Ragging", to: "/students#anti-ragging" },
      { label: "Ward Counseling", to: "/students/ward-counseling" },
      { label: "Study Link", to: "/students/study-link" },
      { label: "Feedback", to: "/students#feedback" },
    ],
  },
  { label: "Newsletter", to: "/newsletter" },
  {
    label: "Campus",
    to: "/campus",
    children: [
      { label: "Facilities", to: "/campus#facilities" },
      { label: "Activities", to: "/campus#activities" },
      { label: "Media", to: "/campus#media" },
      { label: "Videos", to: "/campus#videos" },
    ],
  },
  { label: "Tender", to: "/tender" },
 { label: "Admissions", to: "/admissions" },
 { label: "Contact", to: "/contact" },
];

// ─── Dropdown ─────────────────────────────────────────────────────────────────
const Dropdown = ({ children }: { children: NavChild[] }) => (
  <motion.div
    initial={{ opacity: 0, y: -8, scale: 0.97 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -8, scale: 0.97 }}
    transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
    className="absolute z-50 top-full left-0 mt-2 min-w-[220px] bg-white/95 backdrop-blur-xl border border-emerald-100/60 rounded-2xl shadow-[0_8px_40px_rgba(5,80,40,0.13)] py-2"
  >
    {children.map((child, i) => (
      <DropdownEntry key={child.label} child={child} index={i} />
    ))}
  </motion.div>
);

const DropdownEntry = ({ child, index }: { child: NavChild; index: number }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = !!child.children?.length;

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.035, duration: 0.18 }}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {hasChildren ? (
        <Link
          to={child.to ?? "#"}
          className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-agri-primary hover:bg-agri-soft/70 cursor-pointer transition-colors duration-150"
        >
          <span>{child.label}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      ) : (
        <Link
          to={child.to ?? "#"}
          className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-agri-primary hover:bg-agri-soft/70 transition-colors duration-150"
        >
          {child.label}
        </Link>
      )}
      <AnimatePresence>
        {hasChildren && open && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 top-0 left-full ml-1 min-w-[220px] bg-white/95 backdrop-blur-xl border border-emerald-100/60 rounded-2xl shadow-[0_8px_40px_rgba(5,80,40,0.13)] py-2"
          >
            {child.children!.map((sub) => (
              <Link
                key={sub.label}
                to={sub.to ?? "#"}
                className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-agri-primary hover:bg-agri-soft/70 transition-colors duration-150"
              >
                {sub.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ─── Desktop item ─────────────────────────────────────────────────────────────
const DesktopItem = ({ item, scrolled }: { item: NavItem; scrolled: boolean }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const active = item.to && (item.to === "/" ? location.pathname === "/" : location.pathname.startsWith(item.to));

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <NavLink
        to={item.to ?? "#"}
        className={`relative flex items-center gap-1 px-2.5 py-2 text-[13px] xl:text-sm font-semibold tracking-wide rounded-xl transition-all duration-300 group ${
          scrolled ? "text-slate-700 hover:text-agri-primary" : "text-white/90 hover:text-white"
        } ${active ? (scrolled ? "text-agri-primary" : "text-agri-yellow") : ""}`}
      >
        <span className="relative whitespace-nowrap">
          {item.label}
          <span
            className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300 ${
              active ? "w-full" : "w-0 group-hover:w-full"
            } ${scrolled ? "bg-agri-leaf" : "bg-agri-yellow"}`}
          />
        </span>
        {item.children && <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
      </NavLink>

      <AnimatePresence>{item.children && open && <Dropdown children={item.children} />}</AnimatePresence>
    </div>
  );
};

// ─── Mobile item ──────────────────────────────────────────────────────────────
const MobileItem = ({ item, onClose, index }: { item: NavItem; onClose: () => void; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      className="border-b border-white/10 last:border-0"
    >
      {item.children ? (
        <>
          <div className="flex items-center justify-between py-4">
            <Link to={item.to ?? "#"} onClick={onClose} className="text-base font-bold text-white">
              {item.label}
            </Link>
            <button onClick={() => setExpanded((p) => !p)} className="p-2">
              <ChevronDown className={`w-5 h-5 text-white transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="pl-4 pb-3 space-y-1">
                  {item.children.map((c) =>
                    c.children?.length ? (
                      <div key={c.label} className="py-1">
                        <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-agri-yellow/80">
                          {c.label}
                        </p>
                        <div className="pl-3 space-y-1 border-l border-white/10 ml-3">
                          {c.children.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.to ?? "#"}
                              onClick={onClose}
                              className="block py-2 px-3 text-sm text-white/70 hover:text-agri-yellow hover:bg-white/5 rounded-lg transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={c.label}
                        to={c.to ?? "#"}
                        onClick={onClose}
                        className="block py-2 px-3 text-sm text-white/70 hover:text-agri-yellow hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {c.label}
                      </Link>
                    )
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        <Link to={item.to ?? "#"} onClick={onClose} className="block py-4 text-base font-bold text-white hover:text-agri-yellow transition-colors">
          {item.label}
        </Link>
      )}
    </motion.div>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // GSAP-driven scroll transition (smooth interpolation)
  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 50,
        end: 99999,
        onUpdate: (self) => setScrolled(self.scroll() > 50),
      });

      // Subtle scale + y shift as user scrolls past hero
      gsap.to(el, {
        scale: 0.985,
        y: 4,
        ease: "none",
        scrollTrigger: { start: 0, end: 200, scrub: 0.5 },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center" style={{ willChange: "transform" }}>
        <div
          ref={containerRef}
          className={`w-full flex items-center justify-between transition-all duration-500 ease-ease-in-out ${
            scrolled
              ? "max-w-[1350px] mx-4 mt-3 px-5 py-2.5 bg-white backdrop-blur-xl shadow-[0_4px_32px_rgba(5,80,40,0.14),0_1.5px_8px_rgba(0,0,0,0.07)] rounded-[22px] border border-emerald-100/50"
              : "max-w-full px-4 md:px-8 py-4 bg-transparent"
          }`}
          style={{ willChange: "transform" }}
        >
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <img
              src="/AgriLogo.png"
              alt="logo"
              className="w-16 h-16 object-contain"
            />
            <div className="hidden sm:block leading-tight">
              <h1 className={`font-bold tracking-tight transition-all duration-500 ${scrolled ? "text-base text-agri-deep" : "text-lg text-white drop-shadow-sm"}`}>
                JKKM College Of <br />
                Agricultural Science
              </h1>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => <DesktopItem key={item.label} item={item} scrolled={scrolled} />)}
          </div>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-all ${scrolled ? "text-slate-700 hover:bg-agri-soft" : "text-white hover:bg-white/10"}`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm lg:hidden overflow-y-auto bg-gradient-to-br from-agri-deep via-agri-primary to-emerald-900 shadow-[-8px_0_40px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <span className="text-white font-black text-base tracking-tight" style={{ fontFamily: "'Georgia', serif" }}>JKKMCAS</span>
                <button onClick={() => setMobileOpen(false)} className="w-9 h-9 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/10">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-5 py-4">
                {navItems.map((item, i) => <MobileItem key={item.label} item={item} onClose={() => setMobileOpen(false)} index={i} />)}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
