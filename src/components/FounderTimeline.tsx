"use client";
import Title from "./Title";
import engineeringData from "../../content/engineering.json";
const founderTimelineData = engineeringData.timeline;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";


const FounderTimeline = () => {
  const { ref } = useScrollView("Experience");

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-4xl m-auto items-center text-center"
      id="timeline"
    >
      <Title title="Leadership &amp; Founder Experience" />

      <p className="text-sm dark:text-white/70 max-w-2xl text-gray-600 -mt-4">
        Verified milestones mapping the evolution from software engineering and systems architecture to technology leadership and cybersecurity practice.
      </p>

      {/* Timeline Items */}
      <div className="relative w-full pl-6 border-l-2 border-cyan-500/30 text-left space-y-6">
        {founderTimelineData.map((item, i) => (
          <motion.div
            key={item.year + i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * i }}
            viewport={{ once: true }}
            className="relative bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-5 shadow-md shadow-black/5 hover:border-cyan-500/40 transition"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] top-6 w-4 h-4 rounded-full bg-cyan-600 dark:bg-cyan-400 ring-4 ring-white dark:ring-gray-900"></div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
              <span className="text-xs font-extrabold text-cyan-700 dark:text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full w-fit">
                {item.year}
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                {item.organization}
              </span>
            </div>

            <h4 className="font-bold text-base text-gray-900 dark:text-white leading-snug">
              {item.title}
            </h4>

            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default FounderTimeline;

