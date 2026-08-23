"use client";
import Title from "./Title";
import cybersecurityData from "../../content/cybersecurity.json";
const writeupsData = cybersecurityData.writeups;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import {
  FaShieldHalved,
  FaArrowRightLong,
  FaDownload,
} from "react-icons/fa6";
import Link from "next/link";

const Writeups = () => {
  const { ref } = useScrollView("Writeups", 0.2);

  return (
    <section
      id="writeups"
      ref={ref}
      className="w-[90%] flex flex-col gap-8 scroll-mt-28 sm:w-[70%] lg:w-1/2"
    >
      <div className="text-center">
        <Title title="Technical Writeups" />
      </div>

      <div className="flex flex-col gap-8">
        {writeupsData.map((writeup, writeupIdx) => (
          <motion.article
            key={writeupIdx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-white/5 border border-cyan-200/60 dark:border-cyan-800/30 rounded-xl overflow-hidden shadow-lg shadow-black/5"
          >
            {/* Writeup Header */}
            <div className="bg-gradient-to-r from-gray-50 to-cyan-50/50 dark:from-gray-900 dark:to-cyan-950/30 px-6 py-5 border-b border-cyan-100 dark:border-cyan-900/30">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <FaShieldHalved className="text-cyan-600 dark:text-cyan-400 text-xl mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold dark:text-white dark:font-normal">
                      {writeup.title}
                    </h3>
                    <div className="flex gap-3 mt-2 flex-wrap">
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400 font-medium">
                        {writeup.category}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {writeup.date}
                      </span>
                    </div>
                  </div>
                </div>
                {(writeup as any).pdfUrl && (
                  <a
                    href={(writeup as any).pdfUrl}
                    download
                    className="flex items-center gap-2 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-medium rounded-lg transition-colors flex-shrink-0"
                    title="Download Report PDF"
                  >
                    <FaDownload />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                )}
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-400 dark:font-[200]">
                {writeup.summary}
              </p>
            </div>

            {/* CTAs */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-white/[0.02] border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex gap-2 flex-wrap">
                {writeup.tools.slice(0, 3).map((tool, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 text-gray-50 font-serrat text-xs rounded-full px-3 py-1 dark:bg-gray-900"
                  >
                    {tool}
                  </span>
                ))}
                {writeup.tools.length > 3 && (
                  <span className="bg-gray-200 text-gray-700 font-serrat text-xs rounded-full px-2 py-1 dark:bg-gray-800 dark:text-gray-400">
                    +{writeup.tools.length - 3}
                  </span>
                )}
              </div>
              <Link
                href={`/cybersecurity/writeups/${(writeup as any).id}`}
                className="group flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-900 dark:hover:text-cyan-300 transition-colors"
              >
                Read Report <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
export default Writeups;

