"use client";
import { useState } from "react";
import Title from "./Title";
import cybersecurityData from "../../content/cybersecurity.json";
const labJournalData = cybersecurityData.journal;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaFlask, FaTerminal, FaWrench, FaLightbulb, FaGithub, FaXmark } from "react-icons/fa6";
import Link from "next/link";
import type { LabJournalEntry } from "../libs/types";

const LabJournal = () => {
  const { ref } = useScrollView("Labs", 0.3);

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

            <Link
              href={`/cybersecurity/labs/${entry.id}`}
              className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-xl transition"
            >
              <FaFlask className="text-xs" /> View Lab Findings
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default LabJournal;
