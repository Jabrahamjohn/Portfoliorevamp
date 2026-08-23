"use client";
import { useState } from "react";
import Title from "./Title";
import ajnetworksJson from "../../content/ajnetworks.json";
const caseStudiesData = ajnetworksJson.caseStudies;
import { useScrollView } from "../libs/hooks";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaDiagramProject,
  FaArrowUpRightFromSquare,
  FaGithub,
  FaXmark,
  FaShieldHalved,
  FaFileLines,
  FaCircleCheck,
  FaClock,
} from "react-icons/fa6";
import type { CaseStudyData } from "../libs/types";

const CaseStudies = () => {
  const { ref } = useScrollView("Case Studies");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyData | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto items-center text-center"
      id="case-studies"
    >
      <Title title="System 03 — Evidence / Case Studies" />

      <p className="text-sm dark:text-white/70 max-w-2xl text-gray-600 -mt-4">
        Evidence-backed architectural case studies detailing real business problems, technical analysis, security controls, and measurable outcomes.
      </p>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left w-full">
        {caseStudiesData.map((study, i) => (
          <motion.div
            key={study.id || i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            viewport={{ once: true }}
            className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-6 shadow-lg shadow-black/5 flex flex-col justify-between gap-4 hover:border-cyan-500/40 transition duration-300 group"
          >
            <div className="flex flex-col gap-3">
              {/* Header Badges */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                  {study.category}
                </span>

                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                    study.statusLabel === "Delivered"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border border-emerald-500/30"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-500/30"
                  }`}
                >
                  {study.statusLabel === "Delivered" ? <FaCircleCheck /> : <FaClock />}
                  {study.statusLabel}
                </span>
              </div>

              {/* Title & Problem */}
              <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                {study.title}
              </h3>

              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Role: <strong className="text-gray-800 dark:text-gray-200 font-semibold">{study.role}</strong>
              </p>

              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
                <strong className="text-gray-900 dark:text-white font-semibold">Problem: </strong>
                {study.problem}
              </p>

              {/* Stack Used Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {study.stackUsed.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
                {study.stackUsed.length > 5 && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 text-gray-400">
                    +{study.stackUsed.length - 5} more
                  </span>
                )}
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/[0.06] dark:border-white/10 mt-auto">
              <span className="text-[11px] text-gray-400 dark:text-gray-500 truncate">
                {study.evidenceText}
              </span>

              <button
                onClick={() => setSelectedCaseStudy(study)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition shadow-sm shadow-cyan-600/30 shrink-0"
              >
                <FaDiagramProject className="text-xs" /> Inspect Case Study
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <FaDiagramProject className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white leading-tight">
                      {selectedCaseStudy.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {selectedCaseStudy.category} • Role: {selectedCaseStudy.role}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCaseStudy(null)}
                  className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition"
                  aria-label="Close modal"
                >
                  <FaXmark className="text-lg" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Problem Statement
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedCaseStudy.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Analysis &amp; Investigation
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedCaseStudy.analysis}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Architectural Approach
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedCaseStudy.approach}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    System Architecture &amp; Tech Stack
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                    {selectedCaseStudy.architecture}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCaseStudy.stackUsed.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <FaShieldHalved /> Security Considerations &amp; Hardening
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedCaseStudy.security}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-700 dark:text-cyan-400 text-xs uppercase tracking-widest mb-1">
                    Outcome &amp; Measurable Business Impact
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedCaseStudy.outcome}
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  Status: <strong className="text-emerald-600 dark:text-emerald-400">{selectedCaseStudy.statusLabel}</strong>
                </span>

                <div className="flex items-center gap-3">
                  {selectedCaseStudy.github && (
                    <a
                      href={selectedCaseStudy.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-white/10 rounded-lg hover:bg-gray-200 dark:hover:bg-white/20 transition"
                    >
                      <FaGithub /> Repository
                    </a>
                  )}

                  {selectedCaseStudy.url && (
                    <a
                      href={selectedCaseStudy.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition shadow-md shadow-cyan-600/20"
                    >
                      <FaArrowUpRightFromSquare className="text-[10px]" /> Live System
                    </a>
                  )}

                  {selectedCaseStudy.writeupSlug && (
                    <a
                      href="#writeups"
                      onClick={() => setSelectedCaseStudy(null)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/20 transition"
                    >
                      <FaFileLines /> Read Writeup
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default CaseStudies;

