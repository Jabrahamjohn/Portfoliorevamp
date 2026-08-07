import { Title } from "../components/main";
import { writeupData } from "../libs/data";
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaShieldHalved, FaChevronDown, FaChevronUp } from "react-icons/fa6";

const Writeups = () => {
  const { ref } = useScrollView("Writeups", 0.2);
  const [expandedSection, setExpandedSection] = useState<number | null>(null);

  const toggleSection = (index: number) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  return (
    <section
      id="writeups"
      ref={ref}
      className="w-[90%] flex flex-col gap-8 scroll-mt-28 sm:w-[70%] lg:w-1/2"
    >
      <div className="text-center">
        <Title title="Technical Writeups" />
      </div>

      {/* Main Writeup */}
      <motion.article
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white dark:bg-white/5 border border-cyan-200/60 dark:border-cyan-800/30 rounded-xl overflow-hidden shadow-lg shadow-black/5"
      >
        {/* Writeup Header */}
        <div className="bg-gradient-to-r from-gray-50 to-cyan-50/50 dark:from-gray-900 dark:to-cyan-950/30 px-6 py-5 border-b border-cyan-100 dark:border-cyan-900/30">
          <div className="flex items-start gap-3">
            <FaShieldHalved className="text-cyan-600 dark:text-cyan-400 text-xl mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold dark:text-white dark:font-normal">
                {writeupData.title}
              </h3>
              <div className="flex gap-3 mt-2 flex-wrap">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400 font-medium">
                  {writeupData.category}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {writeupData.date}
                </span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 dark:font-[200]">
            {writeupData.summary}
          </p>
        </div>

        {/* Writeup Sections (Accordion) */}
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {writeupData.sections.map((section, i) => (
            <div key={i}>
              <button
                onClick={() => toggleSection(i)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white dark:font-normal">
                  {section.heading}
                </h4>
                {expandedSection === i ? (
                  <FaChevronUp className="text-gray-400 text-sm flex-shrink-0" />
                ) : (
                  <FaChevronDown className="text-gray-400 text-sm flex-shrink-0" />
                )}
              </button>
              {expandedSection === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-5"
                >
                  <div className="text-gray-700 dark:text-gray-300 dark:font-[200] text-sm leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Tools Used */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-white/[0.02] border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
            Tools & Technologies
          </p>
          <div className="flex gap-2 flex-wrap">
            {writeupData.tools.map((tool, i) => (
              <span
                key={i}
                className="bg-gray-800 text-gray-50 font-serrat text-xs rounded-full px-3 py-1 dark:bg-gray-900"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </section>
  );
};
export default Writeups;
