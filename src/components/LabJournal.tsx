import { useState } from "react";
import { Title } from "../components/main";
import { labJournalData } from "../libs/data";
import { useScrollView } from "../libs/hooks";
import { motion, AnimatePresence } from "framer-motion";
import { FaFlask, FaXmark, FaGithub, FaTerminal, FaWrench, FaLightbulb } from "react-icons/fa6";
import type { LabJournalEntry } from "../libs/types";

const LabJournal = () => {
  const { ref } = useScrollView("Lab Journal");
  const [selectedEntry, setSelectedEntry] = useState<LabJournalEntry | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto items-center text-center"
      id="labs"
    >
      <Title title="Security Lab Journal" />

      <p className="text-sm dark:text-white/70 max-w-2xl text-gray-600 -mt-4">
        Continuous log of hands-on security labs, threat detection exercises, and vulnerability assessments executed during the CyberShujaa 30 Days to Hire Challenge and independent research.
      </p>

      {/* Lab Entries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left w-full">
        {labJournalData.map((entry, i) => (
          <motion.div
            key={entry.id || i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            viewport={{ once: true }}
            className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-5 shadow-lg shadow-black/5 flex flex-col justify-between gap-4 hover:border-cyan-500/40 transition duration-300 group"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                  {entry.category}
                </span>
                <span className="text-[11px] text-gray-400 font-mono">{entry.date}</span>
              </div>

              <h4 className="font-bold text-base text-gray-900 dark:text-white leading-snug">
                {entry.title}
              </h4>

              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                <strong className="text-gray-900 dark:text-white font-semibold">Objective: </strong>
                {entry.objective}
              </p>

              {/* Tools Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {entry.tools.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedEntry(entry)}
              className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-xl transition"
            >
              <FaFlask className="text-xs" /> View Lab Findings
            </button>
          </motion.div>
        ))}
      </div>

      {/* Lab Detail Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <FaFlask className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white leading-tight">
                      {selectedEntry.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Category: {selectedEntry.category} • Date: {selectedEntry.date}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedEntry(null)}
                  className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition"
                  aria-label="Close modal"
                >
                  <FaXmark className="text-lg" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <FaTerminal /> Environment &amp; Objective
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 text-xs mb-1 font-semibold">
                    Target Environment: {selectedEntry.environment}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedEntry.objective}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <FaWrench /> Tools &amp; Instrumentation
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedEntry.tools.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-neutral-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Analysis &amp; Execution Strategy
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedEntry.analysis}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Security Findings &amp; Evidence
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                    {selectedEntry.findings}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 italic">
                    Evidence captured: {selectedEntry.evidence}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Remediation &amp; Recommendation
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedEntry.recommendation}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                  <h4 className="font-bold text-cyan-800 dark:text-cyan-300 text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <FaLightbulb /> Key Practical Lessons Learned
                  </h4>
                  <p className="text-xs text-cyan-900 dark:text-cyan-200 font-medium">
                    {selectedEntry.lessonsLearned}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  CyberShujaa Practical Lab Series
                </span>

                {selectedEntry.githubUrl && (
                  <a
                    href={selectedEntry.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition"
                  >
                    <FaGithub /> View Lab Repo
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default LabJournal;
