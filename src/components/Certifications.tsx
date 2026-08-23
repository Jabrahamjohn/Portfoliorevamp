"use client";
import { useState } from "react";
import Title from "./Title";
import certificationsJson from "../../content/certifications.json";
import engineeringData from "../../content/engineering.json";
const certificationsData = certificationsJson.certifications;
const educationData = engineeringData.education;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaGraduationCap, FaArrowUpRightFromSquare, FaEye } from "react-icons/fa6";
import type { CertificationData, CertificationCategory } from "../libs/types";
import CertificateModal from "./CertificateModal";

const statusColors: Record<string, string> = {
  Completed:
    "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 border border-green-500/20",
  Verified:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border border-emerald-500/30",
  "In Progress":
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border border-amber-500/20",
  "Currently Participating":
    "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400 border border-cyan-500/30",
};

const categories: CertificationCategory[] = [
  "All",
  "Cybersecurity & Software",
  "Networking & Systems",
  "Professional & Experience",
];

const Certifications = () => {
  const { ref } = useScrollView("Certifications", 0.3);
  const [activeCategory, setActiveCategory] = useState<CertificationCategory>("All");
  const [selectedCert, setSelectedCert] = useState<CertificationData | null>(null);

  const filteredCertifications =
    activeCategory === "All"
      ? certificationsData
      : certificationsData.filter((c) => c.category === activeCategory);

  return (
    <section
      id="certifications"
      ref={ref}
      className="w-[92%] sm:w-[85%] lg:w-[70%] max-w-5xl flex flex-col gap-10 text-center scroll-mt-28 mx-auto"
    >
      <Title title="Certifications & Qualifications" />

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/30 scale-105"
                  : "bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 border border-black/5 dark:border-white/10"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Certifications List */}
      {filteredCertifications.length > 0 && (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {filteredCertifications.map((cert, i) => (
              <motion.div
                key={cert.id || i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-5 shadow-lg shadow-black/5 flex flex-col justify-between gap-4 hover:border-cyan-500/40 transition duration-300"
              >
                {/* Header & Meta */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[11px] px-3 py-0.5 rounded-full font-medium w-fit ${
                        statusColors[cert.status] || statusColors.Completed
                      }`}
                    >
                      {cert.status}
                    </span>

                    {cert.distinction && (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        {cert.distinction}
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-base text-gray-900 dark:text-white leading-snug">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-cyan-700 dark:text-cyan-400 font-medium">
                    {cert.issuer} {cert.year ? `• ${cert.year}` : ""}
                  </p>

                  {cert.details && (
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                      {cert.details}
                    </p>
                  )}
                </div>

                {/* Footer Action Buttons */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/[0.06] dark:border-white/10 mt-auto">
                  <span className="text-[11px] text-gray-400 dark:text-gray-500 truncate">
                    {cert.certNumber ? `ID: ${cert.certNumber}` : cert.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition"
                        title="Verify credential on official site"
                      >
                        <FaArrowUpRightFromSquare className="text-[10px]" /> Verify
                      </a>
                    )}

                    {(cert.pdfUrl || cert.previewImgUrl) && (
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition shadow-sm shadow-cyan-600/30"
                      >
                        <FaEye className="text-xs" /> View
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {educationData.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-5 flex items-center justify-center gap-2">
            <FaGraduationCap /> Higher Education
          </h3>
          <div className="flex flex-col gap-4">
            {educationData.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl px-6 py-4 shadow-md shadow-black/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-left"
              >
                <div>
                  <h4 className="font-semibold dark:text-white dark:font-normal">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {edu.institution}
                    {edu.year && ` • ${edu.year}`}
                  </p>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium w-fit ${
                    statusColors[edu.status] || statusColors.Completed
                  }`}
                >
                  {edu.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* PDF Modal */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};

export default Certifications;

