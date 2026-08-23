"use client";
import Title from "./Title";
import cybersecurityData from "../../content/cybersecurity.json";
const methodologyData = cybersecurityData.methodology;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import {
  FaMagnifyingGlass,
  FaCompassDrafting,
  FaCode,
  FaShieldHalved,
  FaServer,
  FaChartLine,
} from "react-icons/fa6";

const iconMap: Record<string, React.ReactNode> = {
  Search: <FaMagnifyingGlass />,
  DraftingCompass: <FaCompassDrafting />,
  Code: <FaCode />,
  ShieldCheck: <FaShieldHalved />,
  Server: <FaServer />,
  Activity: <FaChartLine />,
};

const HowIThink = () => {
  const { ref } = useScrollView("Methodology");

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto items-center text-center"
      id="how-i-think"
    >
      <Title title="System 02 — How I Think" />

      {/* Core Principle Banner */}
      <div className="bg-gradient-to-r from-cyan-900/10 via-cyan-500/10 to-emerald-900/10 border border-cyan-500/20 rounded-2xl p-6 text-center max-w-3xl">
        <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
          "Security is an integrated dimension of architecture and engineering — not an afterthought."
        </p>
      </div>

      {/* Methodology Pipeline Flow */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left w-full">
        {methodologyData.map((stage, index) => (
          <motion.div
            key={stage.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * index }}
            viewport={{ once: true }}
            className="relative bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-6 shadow-lg shadow-black/5 flex flex-col justify-between gap-3 hover:border-cyan-500/40 transition duration-300 group"
          >
            {/* Header / Number */}
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-cyan-600/30 dark:text-cyan-400/30 group-hover:text-cyan-600 transition">
                {stage.stepNumber}
              </span>
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-lg">
                {iconMap[stage.iconName] || <FaCode />}
              </div>
            </div>

            {/* Content */}
            <div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                {stage.name}
              </h4>
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 mb-2">
                {stage.summary}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                {stage.details}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default HowIThink;

