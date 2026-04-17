import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

// ─── Nav Data ─────────────────────────────────────────────────────────────────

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

// ─── Types ────────────────────────────────────────────────────────────────────

type NavChild = {
  label: string;
  href: string;
  children?: NavChild[];
};

type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

// ─── Nested Dropdown ──────────────────────────────────────────────────────────

const NestedDropdown = ({
  children,
  depth = 0,
}: {
  children: NavChild[];
  depth?: number;
}) => {
  const [activeNested, setActiveNested] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: depth === 0 ? -8 : 0, x: depth > 0 ? -8 : 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: depth === 0 ? -8 : 0, x: depth > 0 ? -8 : 0 }}
      transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
      className={`
        absolute z-50 min-w-[220px] 
        ${depth === 0 ? "top-full left-0 mt-2" : "top-0 left-full ml-1"}
        bg-white/95 backdrop-blur-xl border border-emerald-100/60
        rounded-2xl shadow-[0_8px_40px_rgba(5,80,40,0.13)]
        overflow-hidden py-2
      `}
    >
      {children.map((child, i) => (
        <div
          key={child.label}
          className="relative group/nested"
          onMouseEnter={() => setActiveNested(child.label)}
          onMouseLeave={() => setActiveNested(null)}
        >
          <motion.a
            href={child.href}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.035, duration: 0.18 }}
            className="
              flex items-center justify-between
              px-4 py-2.5 text-sm font-medium
              text-slate-700 hover:text-emerald-700
              hover:bg-emerald-50/70
              transition-colors duration-150
            "
          >
            <span>{child.label}</span>
            {child.children && (
              <ChevronDown className="w-3.5 h-3.5 -rotate-90 opacity-50" />
            )}
          </motion.a>

          <AnimatePresence>
            {child.children && activeNested === child.label && (
              <NestedDropdown children={child.children} depth={depth + 1} />
            )}
          </AnimatePresence>
        </div>
      ))}
    </motion.div>
  );
};

// ─── Desktop Nav Item ─────────────────────────────────────────────────────────

const DesktopNavItem = ({
  item,
  scrolled,
}: {
  item: NavItem;
  scrolled: boolean;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <a
        href={item.href ?? "#"}
        className={`
          relative flex items-center gap-1 px-3 py-2
          text-sm font-semibold tracking-wide
          rounded-xl transition-all duration-300
          group
          ${
            scrolled
              ? "text-slate-700 hover:text-emerald-700 hover:bg-emerald-50"
              : "text-white/90 hover:text-white hover:bg-white/10"
          }
        `}
      >
        {/* Animated underline */}
        <span className="relative">
          {item.label}
          <span
            className={`
              absolute -bottom-0.5 left-0 h-[2px] w-0 rounded-full
              transition-all duration-300 group-hover:w-full
              ${scrolled ? "bg-emerald-600" : "bg-white/70"}
            `}
          />
        </span>
        {item.children && (
          <ChevronDown
            className={`
              w-3.5 h-3.5 transition-transform duration-300
              ${open ? "rotate-180" : "rotate-0"}
            `}
          />
        )}
      </a>

      <AnimatePresence>
        {item.children && open && (
          <NestedDropdown children={item.children} depth={0} />
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Mobile Nav Item ──────────────────────────────────────────────────────────

const MobileNavItem = ({
  item,
  onClose,
  index,
}: {
  item: NavItem;
  onClose: () => void;
  index: number;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.055, duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="border-b border-white/10 last:border-0"
    >
      {item.children ? (
        <>
          <button
            onClick={() => setExpanded((p) => !p)}
            className="w-full flex items-center justify-between py-4 text-base font-bold text-white"
          >
            <span>{item.label}</span>
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <div className="pl-4 pb-3 space-y-1">
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      onClick={onClose}
                      className="block py-2 px-3 text-sm text-white/70 hover:text-emerald-300 hover:bg-white/5 rounded-lg transition-colors duration-150"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        <a
          href={item.href}
          onClick={onClose}
          className="block py-4 text-base font-bold text-white hover:text-emerald-300 transition-colors"
        >
          {item.label}
        </a>
      )}
    </motion.div>
  );
};

// ─── Main Navbar ──────────────────────────────────────────────────────────────

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Fixed outer shell ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-center"
        style={{ willChange: "transform" }}
      >
        {/* ── Transforming inner container ── */}
        <div
          className={`
            w-full flex items-center justify-between
            transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
            ${
              scrolled
                ? /* ── SCROLLED: floating pill card ── */
                  "max-w-[1200px] mx-4 mt-3 px-5 py-2.5 " +
                  "bg-white/92 backdrop-blur-xl " +
                  "shadow-[0_4px_32px_rgba(5,80,40,0.14),0_1.5px_8px_rgba(0,0,0,0.07)] " +
                  "rounded-[22px] border border-emerald-100/50"
                : /* ── INITIAL: full-width transparent ── */
                  "max-w-full px-8 py-4 bg-transparent"
            }
          `}
        >
          {/* ── Logo ── */}
          <a
            href="#home"
            className="flex items-center gap-3 flex-shrink-0 group"
          >
            {/* Logo image with size transition */}
            <div
              className={`
                relative flex-shrink-0 overflow-hidden rounded-full
                ring-2 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                ${scrolled
                  ? "w-10 h-10 ring-emerald-200 shadow-md"
                  : "w-14 h-14 ring-white/30 shadow-lg"
                }
              `}
            >
              <img
                src="/AgriLogo.png"
                alt="JKKMCAS Logo"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text block — fades between states */}
            <div className="hidden sm:block leading-tight">
              <h1
                className={`
                  font-black tracking-tight transition-all duration-500
                  ${scrolled
                    ? "text-base text-emerald-800"
                    : "text-lg text-white drop-shadow-sm"
                  }
                `}
                style={{ fontFamily: "'Georgia', serif" }}
              >
                JKKMCAS
              </h1>
              <p
                className={`
                  text-[11px] font-medium tracking-wide transition-all duration-500
                  ${scrolled ? "text-emerald-600/80" : "text-white/70"}
                `}
              >
                Agricultural Science
              </p>
            </div>
          </a>

          {/* ── Desktop menu ── */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => (
              <DesktopNavItem key={item.label} item={item} scrolled={scrolled} />
            ))}
          </div>

          {/* ── Mobile toggle ── */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`
              lg:hidden flex items-center justify-center
              w-10 h-10 rounded-xl transition-all duration-200
              ${scrolled
                ? "text-slate-700 hover:bg-emerald-50"
                : "text-white hover:bg-white/10"
              }
            `}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="w-6 h-6" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ── Mobile fullscreen overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="
                fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm
                lg:hidden overflow-y-auto
                bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900
                shadow-[-8px_0_40px_rgba(0,0,0,0.25)]
              "
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <img
                    src="/AgriLogo.png"
                    alt="JKKMCAS"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20"
                  />
                  <span
                    className="text-white font-black text-base tracking-tight"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    JKKMCAS
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav links */}
              <div className="px-5 py-4">
                {navItems.map((item, i) => (
                  <MobileNavItem
                    key={item.label}
                    item={item}
                    onClose={() => setMobileOpen(false)}
                    index={i}
                  />
                ))}
              </div>

              {/* Footer badge */}
              <div className="px-6 py-5 mt-2 border-t border-white/10">
                <p className="text-xs text-white/40 text-center">
                  Jai Krishnambal Kasiviswanathan<br />
                  Matriculation Cbse School
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;