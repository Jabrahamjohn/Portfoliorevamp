"use client";
import Title from "./Title";
import ajnetworksJson from "../../content/ajnetworks.json";
const ajnetworksData = ajnetworksJson.ajnetworksInfo;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaBuildingColumns, FaArrowRightLong, FaCircleCheck } from "react-icons/fa6";

const AJNetworksBridge = () => {
  const { ref } = useScrollView("AJNETWORKS");

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto items-center text-center"
      id="ajnetworks"
    >
      <Title title="System 05 — AJNETWORKS Bridge" />

      {/* Main Bridge Card */}
      <div className="w-full bg-gradient-to-br from-gray-900 via-gray-950 to-neutral-900 text-white rounded-3xl p-7 sm:p-10 shadow-2xl shadow-black/40 border border-cyan-500/30 text-left flex flex-col gap-6 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 flex items-center gap-2 mb-1">
              <FaBuildingColumns /> Technology Practice
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {ajnetworksData.companyName}
            </h3>
            <p className="text-xs text-cyan-300 font-medium mt-0.5">
              {ajnetworksData.tagline}
            </p>
          </div>

          <a
            href={ajnetworksData.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition shadow-lg shadow-cyan-600/30 w-fit shrink-0"
          >
            Explore AJNETWORKS
            <FaArrowRightLong className="group-hover:translate-x-1 transition" />
          </a>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base leading-relaxed text-gray-300">
          {ajnetworksData.description}
        </p>

        {/* Delivery Methodology Flow */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
            Consulting &amp; Delivery Lifecycle
          </h4>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gray-300">
            {ajnetworksData.methodology.map((m, idx) => (
              <div key={m} className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-lg border border-white/10 font-sans font-semibold">
                  {m}
                </span>
                {idx < ajnetworksData.methodology.length - 1 && (
                  <span className="text-cyan-400 font-bold">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core Services Offered */}
        <div className="pt-4 border-t border-white/10">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
            Practice Offerings
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ajnetworksData.services.map((service) => (
              <div key={service} className="flex items-center gap-2 text-xs text-gray-300">
                <FaCircleCheck className="text-cyan-400 text-sm shrink-0" />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AJNetworksBridge;

