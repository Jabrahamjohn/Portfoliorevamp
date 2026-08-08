import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { navMenu } from "../libs/data";
import { useActiveSectionContext } from "../context/avtive-section-context";
import type { SectionNameType } from "../libs/types";
import ThemeSwitcher from "./ThemeSwitcher";

// Grouping navigation items for clean mobile/tablet layout
const navCategories: {
  category: string;
  itemTitles: SectionNameType[];
}[] = [
  {
    category: "Overview",
    itemTitles: ["Home", "About", "Experience"],
  },
  {
    category: "Methodology & Architecture",
    itemTitles: ["Methodology", "Why Security", "Security Practice", "AJNETWORKS"],
  },
  {
    category: "Evidence & Research",
    itemTitles: ["Case Studies", "Lab Journal", "Writeups", "Certifications"],
  },
  {
    category: "Contact",
    itemTitles: ["Contact"],
  },
];

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (title: SectionNameType) => {
    setActiveSection(title);
    setTimeOfLastClick(Date.now());
    setIsOpen(false);
  };

  return (
    <div className="lg:hidden">
      {/* Hamburger / Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Navigation Menu"
        aria-expanded={isOpen}
        className="relative z-50 flex items-center justify-center p-2 rounded-full bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-800 shadow-md backdrop-blur-md text-gray-800 dark:text-gray-100 hover:text-green-600 dark:hover:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        <div className="w-6 h-5 flex flex-col justify-between items-center relative">
          <motion.span
            animate={isOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
            className="w-full h-0.5 bg-current rounded-full transition-transform origin-center"
          />
          <motion.span
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-full h-0.5 bg-current rounded-full transition-opacity"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
            className="w-full h-0.5 bg-current rounded-full transition-transform origin-center"
          />
        </div>
      </button>

      {/* Drawer Overlay & Content */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setIsOpen(false)}
                  className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md"
                />

                {/* Menu Drawer */}
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 250 }}
                  className="fixed top-0 right-0 z-50 h-full w-full max-w-sm sm:max-w-md bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl border-l border-gray-200 dark:border-gray-800 shadow-2xl p-6 flex flex-col overflow-y-auto"
                >
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between pb-6 mb-4 border-b border-gray-200 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                      <span className="font-jolly text-2xl text-gray-900 dark:text-white">
                        A<span className="text-green-600">J</span>
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                        Navigation
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <ThemeSwitcher />
                      <button
                        onClick={() => setIsOpen(false)}
                        aria-label="Close Navigation Menu"
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 focus:outline-none"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Categorized Links */}
                  <div className="flex-1 space-y-6">
                    {navCategories.map((cat, idx) => (
                      <div key={idx} className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400">
                          {cat.category}
                        </h3>
                        <div className="grid grid-cols-1 gap-1">
                          {cat.itemTitles.map((title) => {
                            const menuItem = navMenu.find((m) => m.title === title);
                            if (!menuItem) return null;
                            const isActive = activeSection === title;
                            return (
                              <a
                                key={menuItem.id}
                                href={menuItem.link}
                                onClick={() => handleNavClick(title)}
                                className={clsx(
                                  "flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium transition-all",
                                  isActive
                                    ? "bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 font-semibold border-l-4 border-green-600"
                                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-gray-950 dark:hover:text-white"
                                )}
                              >
                                <span>{title}</span>
                                {isActive && (
                                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                )}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Drawer Footer */}
                  <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-800 text-center text-xs text-gray-500 dark:text-gray-400">
                    <p className="font-mono">AJNETWORKS Systems & Security Hub</p>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default MobileNav;
