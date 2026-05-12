import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";

const NotificationDrawer = () => {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<{ image_url: string; enabled: any } | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/home_api.php`)
      .then(res => res.json())
      .then(data => {
        if (data.notice) {
          setConfig({
            image_url: data.notice.image_url,
            enabled: parseInt(data.notice.enabled) === 1
          });
        }
      });
  }, []);

  // Auto-open on every load if enabled
  useEffect(() => {
    if (config?.enabled) {
      const t = setTimeout(() => {
        setOpen(true);
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [config]);

  // Lock body scroll + ESC to close
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  if (!config?.enabled || !config?.image_url) return null;

  return (
    <>
      {/* Floating Bell Button */}
      <motion.button
        aria-label="Open notice"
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
            <motion.div
              key="notice-viewer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={close}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            >
              <motion.div
                key="panel"
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1, 
                  y: 0,
                  transition: { type: "spring", damping: 25, stiffness: 300 }
                }}
                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-fit h-fit max-w-[95vw] max-h-[95vh]"
              >
                {/* Close Button: Glassmorphism style */}
                <motion.button
                  onClick={close}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -top-4 -right-4 md:-top-6 md:-right-6 z-[110] h-10 w-10 md:h-12 md:w-12 
                             rounded-full flex items-center justify-center
                             bg-white/10 backdrop-blur-md border border-white/20 text-white
                             shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-colors"
                >
                  <X className="h-5 w-5 md:h-6 md:w-6" />
                </motion.button>

                {/* Floating Image Component */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative group"
                >
                  <motion.img
                    src={getFullUrl(config.image_url)}
                    alt="Notice"
                    className="block rounded-xl md:rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.7)]
                               max-w-[90vw] max-h-[90vh] object-contain pointer-events-auto"
                    initial={{ filter: "blur(10px)", opacity: 0 }}
                    animate={{ filter: "blur(0px)", opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Subtle edge glow */}
                  <div className="absolute inset-0 rounded-xl md:rounded-3xl border border-white/10 pointer-events-none" />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default NotificationDrawer;
