"use client";

import React, { useEffect, useState, useId } from "react";
import {
  FaShieldHalved,
  FaDownload,
  FaPrint,
  FaShareNodes,
  FaCheck,
  FaListUl,
  FaChevronDown,
  FaChevronUp,
  FaCircleExclamation,
  FaUserShield,
  FaServer,
  FaClock,
} from "react-icons/fa6";

interface Section {
  heading: string;
  content: string;
}

interface WriteupSidebarProps {
  writeup: {
    id: string;
    title: string;
    date: string;
    category: string;
    summary: string;
    pdfUrl?: string;
    sections: Section[];
    tools?: string[];
    relatedProject?: string;
  };
}

export function generateSectionId(heading: string, index: number): string {
  // Normalize headings into clean, stable URL slugs
  const cleaned = heading
    .toLowerCase()
    .replace(/^\d+[\.\s\-\:]+/, "") // Remove leading numbers like "1. ", "01 - "
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-");

  return cleaned || `section-${index + 1}`;
}

export default function WriteupSidebar({ writeup }: WriteupSidebarProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const sectionsWithIds = writeup.sections.map((section, idx) => ({
    ...section,
    id: generateSectionId(section.heading, idx),
    cleanTitle: section.heading.replace(/^\d+[\.\s\-\:]+/, "").trim(),
  }));

  // Scrollspy via IntersectionObserver & Reading Progress via Passive Scroll Listener
  useEffect(() => {
    // 1. Reading Progress calculation
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const scrolled = Math.min(Math.max((window.scrollY / docHeight) * 100, 0), 100);
        setProgress(Math.round(scrolled));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // 2. IntersectionObserver for active TOC section
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          // Sort by proximity to top of viewport
          const topEntry = visibleEntries.reduce((prev, curr) =>
            curr.boundingClientRect.top >= 0 && curr.boundingClientRect.top < prev.boundingClientRect.top
              ? curr
              : prev
          );
          setActiveSectionId(topEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 1],
      }
    );

    sectionsWithIds.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [writeup]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const yOffset = -90; // Top offset for sticky navbar
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({
      top: y,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    if (history.pushState) {
      history.pushState(null, "", `#${id}`);
    }
    setActiveSectionId(id);
    setIsMobileMenuOpen(false);
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({
          title: writeup.title,
          text: writeup.summary,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // Fallback to clipboard if share was cancelled or failed
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch (err) {
      // Clipboard write failed
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <aside className="w-full relative lg:sticky lg:top-28">
      {/* Mobile/Tablet Collapsible Bar */}
      <div className="lg:hidden mb-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
              {progress}% READ
            </span>
            <div className="w-24 h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-500 transition-all duration-150"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Reading progress"
              />
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle table of contents"
          >
            <FaListUl className="text-xs" />
            <span>Contents ({sectionsWithIds.length})</span>
            {isMobileMenuOpen ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
          </button>
        </div>

        {/* Mobile Expanded Drawer */}
        {isMobileMenuOpen && (
          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
            <nav aria-label="Mobile Table of Contents">
              <ul className="space-y-1">
                {sectionsWithIds.map((s, idx) => {
                  const isActive = activeSectionId === s.id;
                  return (
                    <li key={s.id}>
                      <button
                        onClick={() => scrollToSection(s.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                          isActive
                            ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 font-semibold border-l-2 border-cyan-500"
                            : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        }`}
                      >
                        <span className="truncate">{s.cleanTitle}</span>
                        <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 ml-2">
                          0{idx + 1}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
              {writeup.pdfUrl && (
                <a
                  href={writeup.pdfUrl}
                  download
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold rounded-lg transition"
                >
                  <FaDownload /> Download
                </a>
              )}
              <button
                onClick={handleShare}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-semibold rounded-lg transition"
              >
                {copiedLink ? <FaCheck className="text-green-500" /> : <FaShareNodes />}
                <span>{copiedLink ? "Link Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Sticky Command Deck Sidebar */}
      <div className="hidden lg:flex flex-col gap-6 max-h-[calc(100vh-8.5rem)] overflow-y-auto pr-2 pb-6 print:hidden">
        {/* Incident Metrics Deck Card */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
              <FaShieldHalved /> Command Deck
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/20">
              SEV-1 CRITICAL
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <FaServer className="text-neutral-400" /> Target
              </span>
              <span className="font-mono font-semibold text-neutral-900 dark:text-neutral-200">
                {writeup.relatedProject || "Host Forensics"}
              </span>
            </div>

            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <FaClock className="text-neutral-400" /> Status
              </span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Closed / Remediated
              </span>
            </div>

            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <FaUserShield className="text-neutral-400" /> Investigator
              </span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-200">
                Abraham John (AJ)
              </span>
            </div>

            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <FaCircleExclamation className="text-neutral-400" /> IR Verdict
              </span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                Host Rebuild
              </span>
            </div>
          </div>

          {/* Reading Progress Indicator */}
          <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-neutral-500 dark:text-neutral-400">Reading Progress</span>
              <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-500 transition-all duration-150 rounded-full"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Reading progress"
              />
            </div>
          </div>
        </div>

        {/* Interactive Table of Contents (TOC) */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col flex-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center justify-between">
            <span>Investigation Sections</span>
            <span className="text-[10px] font-mono font-normal">0{sectionsWithIds.length} Total</span>
          </h3>

          <nav aria-label="Desktop Table of Contents" className="flex-1 overflow-y-auto">
            <ul className="space-y-1">
              {sectionsWithIds.map((s, idx) => {
                const isActive = activeSectionId === s.id;
                return (
                  <li key={s.id}>
                    <button
                      onClick={() => scrollToSection(s.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between group ${
                        isActive
                          ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold border-l-2 border-cyan-500 shadow-sm"
                          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-neutral-200"
                      }`}
                    >
                      <span className="truncate pr-2">{s.cleanTitle}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          isActive
                            ? "text-cyan-600 dark:text-cyan-400 font-bold"
                            : "text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Action Buttons Deck */}
          <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-col gap-2">
            {writeup.pdfUrl && (
              <a
                href={writeup.pdfUrl}
                download
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold rounded-xl transition shadow-sm shadow-cyan-600/20"
                title="Download complete incident report in markdown format"
              >
                <FaDownload /> Download Report (.md)
              </a>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-medium rounded-xl transition"
                title="Print or Save to PDF"
              >
                <FaPrint className="text-xs" /> Print / PDF
              </button>

              <button
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-medium rounded-xl transition"
                title="Share or Copy Report Link"
              >
                {copiedLink ? (
                  <>
                    <FaCheck className="text-green-500 text-xs" />
                    <span className="text-green-600 dark:text-green-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <FaShareNodes className="text-xs" />
                    <span>Share Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
