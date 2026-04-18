import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";

const NOTICE_IMAGE = "/news.jpeg";
const STORAGE_KEY = "notice-drawer-seen-v1";

const NotificationDrawer = () => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Auto-open once
  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      const t = setTimeout(() => {
        setOpen(true);
        localStorage.setItem(STORAGE_KEY, "1");
      }, 1500);
      return () => clearTimeout(t);
    }
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const panelMotion = isMobile
    ? {
        initial: { y: "100%", opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: "100%", opacity: 0 },
      }
    : {
        initial: { x: "100%", opacity: 0, scale: 0.96 },
        animate: { x: 0, opacity: 1, scale: 1 },
        exit: { x: "100%", opacity: 0, scale: 0.96 },
      };

  return (
    <>
      {/* Floating Bell Button */}
      <motion.button
        aria-label="Open notifications"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="fixed top-24 right-5 z-[60] h-12 w-12 rounded-full flex items-center justify-center
                   border border-white/30 bg-white/15 backdrop-blur-xl
                   shadow-[0_8px_30px_rgba(20,83,45,0.25)]
                   hover:shadow-[0_8px_40px_hsl(var(--accent)/0.5)]
                   text-foreground transition-shadow"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute top-2 right-2.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background animate-pulse" />
      </motion.button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <>
              {/* Overlay */}
              <motion.div
                key="overlay"
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                transition={{ duration: 0.3 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[100] bg-black/60"
                style={{ WebkitBackdropFilter: "blur(8px)" }}
              />

              {/* Drawer Panel */}
              <motion.aside
                key="panel"
                {...panelMotion}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className={
                  isMobile
                    ? "fixed inset-x-0 bottom-0 z-[101] h-[85vh] rounded-t-3xl bg-neutral-950 shadow-2xl flex flex-col overflow-hidden"
                    : "fixed top-0 right-0 z-[101] h-screen w-[45vw] max-w-[650px] min-w-[380px] md:w-[45vw] sm:w-[60vw] rounded-l-3xl bg-neutral-950 shadow-2xl flex flex-col overflow-hidden"
                }
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-neutral-950">
                  <div className="flex items-center gap-2 text-white">
                    <Bell className="h-4 w-4 text-accent" />
                    <span className="font-heading font-semibold tracking-wide text-sm uppercase">
                      Latest Notice
                    </span>
                  </div>
                  <motion.button
                    aria-label="Close notifications"
                    onClick={() => setOpen(false)}
                    whileHover={{ rotate: 90, scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="h-9 w-9 rounded-full flex items-center justify-center
                               bg-white/10 hover:bg-white/20 text-white border border-white/15"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                {/* Image area */}
                <div className="flex-1 min-h-0 flex items-center justify-center bg-black p-3">
                  <motion.img
                    src={NOTICE_IMAGE}
                    alt="Latest college notice"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
                  />
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default NotificationDrawer;
