"use client";
import Title from "./Title";
import cybersecurityData from "../../content/cybersecurity.json";
const whySecurityFlow = cybersecurityData.whySecurity;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaShieldHalved, FaNetworkWired } from "react-icons/fa6";

const WhySecuritySystems = () => {
  const { ref } = useScrollView("Why Security");

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto items-center text-center"
      id="why-security"
    >
      <Title title="Why Security + Systems?" />

      {/* Narrative Card */}
      <div className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/5 text-left flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xl">
            <FaShieldHalved />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              The Systems Advantage in Security Analysis
            </h3>
            <p className="text-xs text-cyan-700 dark:text-cyan-400 font-semibold">
              Security is stronger when you understand how the system was built.
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-gray-700 dark:text-white/80">
          My background spans software engineering, systems architecture, networking, infrastructure, and technology operations. This engineering depth provides a distinct advantage in security analysis: rather than treating applications as black boxes, I evaluate security controls based on how components connect, where trust boundaries exist, and where architectural assumptions can fail.
        </p>

        {/* Architectural Flow Diagram */}
        <div className="mt-4 pt-6 border-t border-black/[0.08] dark:border-white/10">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-6 flex items-center justify-center gap-2">
            <FaNetworkWired /> Security Perspective Analytical Flow
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whySecurityFlow.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-xl p-4 flex flex-col justify-between gap-2 text-left hover:border-cyan-500/30 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                    STEP {item.step}
                  </span>
                  {i < whySecurityFlow.length - 1 && (
                    <span className="text-xs text-gray-400 hidden lg:inline">→</span>
                  )}
                </div>
                <h5 className="font-bold text-xs text-gray-900 dark:text-white leading-tight">
                  {item.title}
                </h5>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-snug">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default WhySecuritySystems;

