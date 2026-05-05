import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const NotificationDrawer = () => {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<{ image_url: string; enabled: boolean } | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      const { data } = await supabase.from("settings").select("value").eq("key", "popup_notice").maybeSingle();
      if (data?.value) {
        setConfig(data.value as { image_url: string; enabled: boolean });
      }
    };
    fetchConfig();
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
              transition={{ duration: 0.35 }}
              onClick={close}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
              style={{ WebkitBackdropFilter: "blur(12px)" }}
            >
              <motion.div
                key="panel"
                initial={{ scale: 0.85, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 30 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                onClick={(e) => e.stopPropagation()}
                className="relative"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative rounded-3xl overflow-hidden
                             border border-white/20 bg-white/5 backdrop-blur-2xl
                             shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6),0_0_60px_hsl(var(--accent)/0.25)]"
                >
                  {/* Close button */}
                  <motion.button
                    aria-label="Close notice"
                    onClick={close}
                    whileHover={{ rotate: 90, scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full flex items-center justify-center
                               bg-black/50 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>

                  <motion.img
                    src={config.image_url}
                    alt="Latest college notice"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="block object-contain rounded-3xl"
                    style={{ maxWidth: "90vw", maxHeight: "85vh" }}
                  />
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
