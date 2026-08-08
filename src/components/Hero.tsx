import {
  FaArrowRightLong,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaShieldHalved,
  FaBriefcase,
  FaDiagramProject,
} from "react-icons/fa6";
import userImage from "../assets/aj.jpg";
import userImageCompressed from "../assets/compressed/aj.jpg";
import { useScrollView } from "../libs/hooks";
import { useActiveSectionContext } from "../context/avtive-section-context";
import { motion } from "framer-motion";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

const Hero = () => {
  const { ref } = useScrollView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <div
      ref={ref}
      className="scroll-mt-40 pt-36 pb-12 h-fit relative grid place-items-center"
      id="#"
    >
      {/* Background Radial Glow */}
      <section className="absolute left-1/2 right-1/2 -translate-x-1/2 w-full rounded-full m-auto blur-[180px] bg-gradient-to-r from-slate-400 via-cyan-500/50 to-emerald-500/40 h-full dark:from-slate-800 dark:via-cyan-600/30 dark:to-emerald-600/20 lg:w-3/5 pointer-events-none"></section>

      <section className="w-[92%] sm:w-4/5 lg:w-3/5 max-w-4xl m-auto grid place-items-center gap-7 relative">
        {/* Profile Avatar */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-36 h-36 rounded-full bg-white flex justify-center items-center shadow-2xl shadow-black/60 dark:bg-gray-950/80 dark:shadow-black ring-4 ring-cyan-500/20 dark:ring-cyan-400/30"
        >
          <LazyLoadImage
            placeholderSrc={userImageCompressed}
            effect="blur"
            wrapperProps={{
              style: {
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              },
            }}
            src={userImage}
            alt="Abraham John — Founder, Technology Architect & Security Analyst"
            className="w-[93%] h-[93%] rounded-full object-cover"
          />
        </motion.div>

        {/* Narrative & Title */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-6 items-center text-center"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 mb-4">
              <FaBriefcase /> Principal Consultant — AJNETWORKS
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              Abraham John
            </h1>

            <p className="mt-2 text-base sm:text-lg font-bold text-cyan-800 dark:text-cyan-300 flex items-center justify-center gap-2">
              <FaShieldHalved /> Founder, Technology Architect &amp; Security Analyst
            </p>
          </div>

          <p className="text-base sm:text-lg dark:text-white/80 dark:font-[200] max-w-2xl leading-relaxed text-gray-700">
            A technology founder and systems-oriented practitioner who understands security in the context of real software, infrastructure, and business operations.
          </p>

          {/* Capabilities Flow Pill */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
            <span className="px-3 py-1 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-lg">Understand</span>
            <span>→</span>
            <span className="px-3 py-1 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-lg">Architect</span>
            <span>→</span>
            <span className="px-3 py-1 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-lg">Build</span>
            <span>→</span>
            <span className="px-3 py-1 bg-white dark:bg-white/5 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 rounded-lg font-semibold">Secure</span>
            <span>→</span>
            <span className="px-3 py-1 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-lg">Deploy</span>
            <span>→</span>
            <span className="px-3 py-1 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-lg">Operate</span>
          </div>

          {/* CTAs */}
          <aside className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mt-2">
            <a
              className="group bg-cyan-700 rounded-full flex items-center gap-3 py-3 px-6 text-sm font-semibold text-white hover:bg-cyan-800 hover:scale-105 transition shadow-lg shadow-cyan-700/20 active:scale-100 dark:bg-cyan-600 dark:hover:bg-cyan-500"
              href="#case-studies"
              onClick={() => {
                setActiveSection("Case Studies");
                setTimeOfLastClick(Date.now());
              }}
            >
              <FaDiagramProject /> View Case Studies
            </a>

            <a
              className="group bg-gray-950 rounded-full flex items-center gap-3 py-3 px-6 text-sm font-semibold text-gray-50 hover:scale-105 transition shadow-lg shadow-black/20 active:scale-100 dark:bg-white/10 dark:hover:bg-white/15"
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
            >
              Get in Touch
              <FaArrowRightLong className="text-white/50 group-hover:translate-x-1 transition" />
            </a>

            <a
              className="group bg-white rounded-full flex items-center gap-2 py-3 px-5 text-sm font-semibold text-gray-900 hover:scale-105 transition shadow-lg shadow-black/10 active:scale-100 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 border border-black/5 dark:border-white/10"
              href="Abraham John Resume_CV.pdf"
              download="Abraham John Resume_CV.pdf"
            >
              Download CV <FaDownload className="text-gray-500 text-xs dark:text-gray-400" />
            </a>

            <div className="flex items-center gap-3">
              <a
                className="bg-white rounded-full w-10 h-10 grid place-items-center text-gray-900 text-base hover:scale-110 transition shadow-md dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15 border border-black/5 dark:border-white/10"
                href="https://www.linkedin.com/in/Jabrahamjohns"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin />
              </a>
              <a
                className="bg-white rounded-full w-10 h-10 grid place-items-center text-gray-900 text-base hover:scale-110 transition shadow-md dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15 border border-black/5 dark:border-white/10"
                href="https://www.github.com/Jabrahamjohn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </a>
            </div>
          </aside>
        </motion.div>
      </section>
    </div>
  );
};

export default Hero;
