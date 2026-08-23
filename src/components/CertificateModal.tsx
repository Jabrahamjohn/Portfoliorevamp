"use client";
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaExternalLinkAlt, FaDownload, FaShieldAlt } from "react-icons/fa";
import type { CertificationData } from "../libs/types";

type CertificateModalProps = {
  cert: CertificationData | null;
  onClose: () => void;
};

const CertificateModal: React.FC<CertificateModalProps> = ({ cert, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (cert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <FaShieldAlt className="text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white leading-tight">
                  {cert.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {cert.issuer} {cert.year ? `• ${cert.year}` : ""}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition"
              aria-label="Close modal"
            >
              <FaTimes className="text-lg" />
            </button>
          </div>

          {/* Body: Embedded PDF or Preview Image */}
          <div className="flex-1 overflow-y-auto p-4 bg-neutral-100 dark:bg-neutral-950 flex flex-col items-center justify-center min-h-[400px]">
            {cert.pdfUrl ? (
              <object
                data={cert.pdfUrl}
                type="application/pdf"
                className="w-full h-[550px] rounded-lg shadow-inner border border-neutral-200 dark:border-neutral-800"
              >
                <div className="flex flex-col items-center justify-center p-6 text-center">
                  <img
                    src={cert.previewImgUrl}
                    alt={cert.title}
                    className="max-h-[400px] object-contain rounded border mb-4"
                  />
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                    PDF preview not embedded in your browser.
                  </p>
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 text-sm font-medium transition"
                  >
                    <FaDownload /> Open / Download PDF
                  </a>
                </div>
              </object>
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center">
                {cert.previewImgUrl && (
                  <img
                    src={cert.previewImgUrl}
                    alt={cert.title}
                    className="max-h-[400px] object-contain rounded border mb-4"
                  />
                )}
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {cert.details}
                </p>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 flex flex-col sm:flex-row sm:items-center gap-2">
              {cert.certNumber && <span>No: {cert.certNumber}</span>}
              {cert.distinction && (
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold">
                  {cert.distinction}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-xl transition"
                >
                  <FaExternalLinkAlt /> Verify Credential
                </a>
              )}

              {cert.pdfUrl && (
                <a
                  href={cert.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-700 rounded-xl transition shadow-md shadow-cyan-600/20"
                >
                  <FaDownload /> Download PDF
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CertificateModal;

