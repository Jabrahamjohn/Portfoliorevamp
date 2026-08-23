"use client";
import Title from "./Title";
import cybersecurityData from "../../content/cybersecurity.json";
const labsData = cybersecurityData.labs;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaFlask, FaUpRightFromSquare } from "react-icons/fa6";

const SecurityLabs = () => {
  const { ref } = useScrollView("Labs", 0.3);

  return (
    <section
      id="labs"
      ref={ref}
      className="w-[90%] flex flex-col gap-8 text-center scroll-mt-28 sm:w-[70%] lg:w-1/2"
    >
      <Title title="Security Labs & Learning" />
      <p className="text-gray-600 dark:text-white/60 dark:font-[200]">
        Ongoing hands-on cybersecurity training and skill development.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {labsData.map((lab, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            viewport={{ once: true }}
            className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-xl p-5 shadow-md shadow-black/5 text-left flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold dark:text-white dark:font-normal flex items-center gap-2">
                <FaFlask className="text-cyan-600 dark:text-cyan-400 text-sm" />
                {lab.platform}
              </h4>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400 font-medium">
                {lab.status}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 dark:font-[200]">
              {lab.description}
            </p>
            {lab.profileUrl && (
              <a
                href={lab.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm flex items-center gap-1.5 text-cyan-700 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors mt-auto"
              >
                <FaUpRightFromSquare className="text-xs" /> View Profile
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};
export default SecurityLabs;

