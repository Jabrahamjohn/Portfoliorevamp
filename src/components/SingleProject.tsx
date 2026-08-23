"use client";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";


import { FaGithub, FaUpRightFromSquare, FaShieldHalved } from "react-icons/fa6";
import type { ProjectData } from "../libs/types";

const categoryLabels: Record<string, { label: string; color: string }> = {
  security: {
    label: "Security",
    color:
      "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300 border-cyan-200 dark:border-cyan-700/40",
  },
  "security-engineering": {
    label: "Security Engineering",
    color:
      "bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400 border-cyan-200 dark:border-cyan-700/30",
  },
  professional: {
    label: "Professional",
    color:
      "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700",
  },
  demonstration: {
    label: "Demo",
    color:
      "bg-gray-50 text-gray-500 dark:bg-gray-800/50 dark:text-gray-400 border-gray-200 dark:border-gray-700/50",
  },
};

const statusLabels: Record<string, { label: string; color: string }> = {
  live: {
    label: "Live",
    color:
      "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  },
  completed: {
    label: "Completed",
    color: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  },
  "in-progress": {
    label: "In Progress",
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
  },
};

const SingleProject = (project: ProjectData) => {
  const {
    projectName,
    category,
    status,
    description,
    securityContext,
    imageUrl,
    stackUsed,
    url,
    github,
    compressedImg,
    writeup,
  } = project;

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "0.85 1"],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.75, 1]);

  const catInfo = categoryLabels[category] || categoryLabels.demonstration;
  const statusInfo = statusLabels[status] || statusLabels.completed;
  const isSecurity =
    category === "security" || category === "security-engineering";
  const hasImage = imageUrl && imageUrl !== "";

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className={`group flex flex-col relative w-full min-w-0 h-fit rounded-xl border shadow-lg shadow-black/10 overflow-hidden transition-all ${
        isSecurity
          ? "bg-gradient-to-br from-gray-100 to-cyan-50/50 border-cyan-200/60 hover:border-cyan-300 dark:from-gray-900 dark:to-cyan-950/30 dark:border-cyan-800/40 dark:hover:border-cyan-700/60"
          : "bg-gray-200 border-black/10 hover:bg-gray-300 dark:bg-white/10 dark:hover:bg-white/15"
      } ${hasImage ? "sm:flex-row sm:h-auto sm:even:flex-row-reverse" : ""}`}
    >
      <div
        className={`w-full h-full flex flex-col text-start pt-5 px-5 pb-6 sm:pt-8 sm:px-8 ${
          hasImage ? "sm:w-1/2" : ""
        }`}
      >
        {/* Badges row */}
        <div className="flex gap-2 mb-3 flex-wrap">
          <span
            className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${catInfo.color}`}
          >
            {isSecurity && (
              <FaShieldHalved className="inline mr-1 text-[10px]" />
            )}
            {catInfo.label}
          </span>
          <span
            className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusInfo.color}`}
          >
            {statusInfo.label}
          </span>
        </div>

        <h2 className="text-2xl font-semibold mb-3 dark:font-normal dark:text-white">
          {projectName}
        </h2>
        <p className="dark:font-[200] dark:text-white/85 mb-3">{description}</p>

        {securityContext && (
          <p className="text-sm text-cyan-800 dark:text-cyan-300/80 mb-3 italic">
            {securityContext}
          </p>
        )}

        {/* Stack tags */}
        <div className="mt-auto mb-4 flex gap-x-1 gap-y-2 flex-wrap">
          {stackUsed.map((stack, i) => (
            <span
              key={i}
              className="bg-gray-800 text-gray-50 font-serrat text-xs rounded-full px-3 py-1 border border-gray-200/30 shadow-md shadow-black/30 dark:bg-gray-900 dark:border-none"
            >
              {stack}
            </span>
          ))}
        </div>

        {/* Evidence links */}
        <div className="flex gap-3 flex-wrap">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm flex items-center gap-1.5 text-cyan-700 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
            >
              <FaUpRightFromSquare className="text-xs" /> Live Demo
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm flex items-center gap-1.5 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              <FaGithub className="text-xs" /> GitHub
            </a>
          )}
          {writeup && (
            <a
              href="#writeups"
              className="text-sm flex items-center gap-1.5 text-cyan-700 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
            >
              📝 Read Writeup
            </a>
          )}
        </div>
      </div>

      {hasImage && (
        <div className="relative w-full h-56 p-3 sm:p-0 sm:h-auto sm:min-h-[280px] sm:w-1/2">
          <LazyLoadImage
            placeholderSrc={compressedImg || undefined}
            wrapperProps={{
              style: {
                width: "100%",
                height: "100%",
                borderRadius: "inherit",
              },
            }}
            src={imageUrl}
            alt={`${projectName} screenshot`}
            className="relative w-full shadow-lg shadow-black/40 h-full object-cover rounded-xl
             sm:absolute sm:top-4 sm:-right-5 sm:shadow-2xl sm:shadow-black sm:group-hover:-translate-x-2 sm:group-hover:translate-y-2 sm:group-hover:-rotate-2 sm:group-hover:scale-[1.02] transition sm:group-even:group-hover:translate-x-2 sm:group-even:group-hover:translate-y-2 sm:group-even:group-hover:rotate-2 sm:group-even:group-hover:scale-[1.02] sm:group-even:-left-5"
          />
        </div>
      )}
    </motion.div>
  );
};
export default SingleProject;



