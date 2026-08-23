"use client";
import { navMenu } from '../libs/data';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useActiveSectionContext } from '../context/avtive-section-context';
import Link from 'next/link';

const NavLinks = () => {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();

  return (
    <ul className="hidden lg:flex items-center gap-3 xl:gap-5 font-spartan bg-white/80 dark:bg-gray-950/80 backdrop-blur-md py-2.5 px-6 tracking-wider border border-black/10 dark:border-white/10 shadow-lg rounded-full w-auto">
      {navMenu.map((menu) => {
        const { id, title, link } = menu;
        return (
          <li key={id} className="relative px-2 py-1 text-xs xl:text-sm font-medium whitespace-nowrap">
            <Link
              href={link}
              className={clsx(
                "transition-all hover:text-gray-950 dark:hover:text-white",
                activeSection === title
                  ? "text-gray-950 dark:text-white font-semibold"
                  : "text-gray-600 dark:text-gray-400"
              )}
              onClick={() => {
                setActiveSection(title);
                setTimeOfLastClick(Date.now());
              }}
            >
              {title}
            </Link>
            {title === activeSection && (
              <motion.span
                layoutId="activeSection"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
                className="absolute inset-0 bg-gray-200/80 -z-10 rounded-full dark:bg-gray-800/80"
              ></motion.span>
            )}
          </li>
        );
      })}
    </ul>
  );
};
export default NavLinks;

