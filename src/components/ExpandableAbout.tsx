import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

interface AboutBlock {
  id: string;
  title: string;
  shortText: string;
  fullText: string[];
  icon?: React.ReactNode;
}

interface ExpandableAboutProps {
  blocks: AboutBlock[];
}

const ExpandableBlock = ({
  block,
  isOpen,
  onToggle,
  isFirst,
}: {
  block: AboutBlock;
  isOpen: boolean;
  onToggle: () => void;
  isFirst: boolean;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: isFirst ? 0 : 0.1 }}
    >
      <motion.div
        className={`relative p-6 md:p-8 rounded-3xl transition-all duration-500 ${
          isOpen
            ? "bg-white dark:bg-slate-800 shadow-xl"
            : "bg-white/60 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-800"
        } border border-white/30 dark:border-slate-700/30`}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className={`absolute inset-0 rounded-3xl transition-opacity duration-500 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          animate={{
            background: isOpen
              ? "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(34,197,94,0.05) 100%)"
              : "linear-gradient(135deg, rgba(16,185,129,0.05) 0%, rgba(34,197,94,0.02) 100%)",
          }}
        />

        <div className="relative z-10">
          <motion.button
            onClick={onToggle}
            className="w-full text-left flex items-start justify-between gap-4"
            whileHover={{ x: 2 }}
          >
            <div className="flex-1">
              <motion.div
                className="flex items-center gap-3 mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {block.title}
                </span>
              </motion.div>

              <motion.h3
                className="font-heading font-bold text-xl md:text-2xl text-slate-900 dark:text-white mb-3"
                layout
              >
                {block.shortText.split(".")[0]}
              </motion.h3>

              <motion.p
                className="text-slate-600 dark:text-slate-300 leading-relaxed"
                initial={{ opacity: 0.8 }}
                animate={{ opacity: isOpen ? 1 : 0.8 }}
              >
                {block.shortText}
              </motion.p>
            </div>

            <motion.div
              className="flex-shrink-0 mt-2"
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <motion.div
                  className="pt-6 mt-6 border-t border-slate-200/50 dark:border-slate-700/50"
                  initial={{ y: 10 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {block.fullText.map((para, i) => (
                    <motion.p
                      key={i}
                      className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4 last:mb-0"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
                    >
                      {para}
                    </motion.p>
                  ))}

                  <motion.button
                    onClick={onToggle}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors group"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ x: -2 }}
                  >
                    <span>Show Less</span>
                    <motion.span
                      animate={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg
                        className="w-4 h-4 transition-transform group-hover:-translate-y-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 15l7-7 7 7"
                        />
                      </svg>
                    </motion.span>
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {!isOpen && (
            <motion.button
              onClick={onToggle}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors group"
              whileHover={{ x: 2 }}
            >
              <span>Learn More</span>
              <motion.span
                animate={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ExpandableAboutSection = ({ blocks }: ExpandableAboutProps) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
      {blocks.map((block, index) => (
        <ExpandableBlock
          key={block.id}
          block={block}
          isOpen={openId === block.id}
          onToggle={() => handleToggle(block.id)}
          isFirst={index === 0}
        />
      ))}
    </div>
  );
};

export default ExpandableAboutSection;
export { ExpandableBlock };