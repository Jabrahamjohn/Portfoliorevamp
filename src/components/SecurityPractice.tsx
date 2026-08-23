"use client";
import Title from "./Title";
import cybersecurityData from "../../content/cybersecurity.json";
const securityPracticeData = cybersecurityData.practice;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaShieldHalved, FaLock, FaCircleCheck, FaFileLines, FaFlask } from "react-icons/fa6";

const SecurityPractice = () => {
  const { ref } = useScrollView("Security Practice");

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto items-center text-center"
      id="security-practice"
    >
      <Title title="System 04 — Security Practice" />

      <p className="text-sm dark:text-white/70 max-w-2xl text-gray-600 -mt-4">
        Capability-oriented security domain map grounded in practical analysis, system controls, and verifiable project evidence.
      </p>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left w-full">
        {securityPracticeData.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            viewport={{ once: true }}
            className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-6 shadow-lg shadow-black/5 flex flex-col gap-4 hover:border-cyan-500/40 transition duration-300"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-black/[0.06] dark:border-white/10">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-lg">
                {i === 0 ? <FaShieldHalved /> : <FaLock />}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {group.title}
              </h3>
            </div>

            <ul className="space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-gray-700 dark:text-gray-300">
                  <FaCircleCheck className="text-cyan-600 dark:text-cyan-400 text-sm shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Supporting Evidence Links Banner */}
      <div className="w-full bg-gradient-to-r from-cyan-900/10 via-cyan-500/10 to-emerald-900/10 border border-cyan-500/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        <div>
          <h4 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
            <FaFlask className="text-cyan-600 dark:text-cyan-400" /> Verifiable Evidence &amp; Practical Artifacts
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            Every capability in this domain map is backed by real project implementations, lab exercises, and writeups.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="#labs"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition"
          >
            <FaFlask /> Lab Journal
          </a>
          <a
            href="#writeups"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition shadow-sm shadow-cyan-600/20"
          >
            <FaFileLines /> Technical Writeups
          </a>
        </div>
      </div>
    </motion.section>
  );
};

export default SecurityPractice;

