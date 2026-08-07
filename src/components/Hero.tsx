import {
  FaArrowRightLong,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaShieldHalved,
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
      className="scroll-mt-40 pt-40 h-fit relative grid place-items-center"
      id="#"
    >
      <section className="absolute left-1/2 right-1/2 -translate-x-1/2 w-full rounded-full m-auto blur-[180px] bg-gradient-to-r from-slate-400 to-cyan-500/60 h-full dark:from-slate-700 dark:to-cyan-600/40 lg:w-3/5"></section>
      <section className="w-[90%] m-auto grid place-items-center gap-8 relative sm:w-3/4 lg:w-1/2">
        <motion.div
          initial={{ scale: 0.2 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.3,
          }}
          className="w-32 h-32 rounded-full bg-white flex justify-center items-center shadow-2xl shadow-black/70 dark:bg-gray-950/70 dark:shadow-black ring-2 ring-cyan-500/20 dark:ring-cyan-400/30"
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
            alt="Abraham John — Security Analyst"
            className="w-[93%] h-[93%] rounded-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ y: 1000, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.3,
          }}
          className="mt-2 flex flex-col gap-10 items-center"
        >
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3 dark:text-white sm:text-4xl">
              Abraham John
            </h1>
            <p className="text-lg font-medium text-cyan-700 dark:text-cyan-400 mb-5 flex items-center justify-center gap-2">
              <FaShieldHalved className="text-base" />
              Security Analyst | Cybersecurity Specialist
            </p>
            <p className="text-center text-lg px-5 dark:text-white/80 dark:font-[200] sm:px-10 max-w-2xl">
              Security-focused engineer who builds, analyzes, and secures
              real-world digital systems. I combine software engineering and
              systems architecture with cybersecurity to identify threats,
              implement controls, and ensure governance.
            </p>
          </div>
          <aside className="flex flex-col gap-4 items-center sm:flex-row sm:flex-wrap sm:justify-center">
            <a
              className="group bg-cyan-700 rounded-full w-fit flex items-center gap-3 py-[10px] px-6 text-white hover:bg-cyan-800 hover:scale-105 transition shadow-xl shadow-black/20 active:scale-100 dark:bg-cyan-600 dark:hover:bg-cyan-700"
              href="#projects"
              onClick={() => {
                setActiveSection("Projects");
                setTimeOfLastClick(Date.now());
              }}
            >
              <FaShieldHalved className="text-sm" />
              View Projects
            </a>
            <a
              className="group bg-gray-950 rounded-full w-fit flex items-center gap-4 py-[10px] px-6 text-gray-50 hover:scale-105 transition shadow-xl shadow-black/20 active:scale-100 dark:bg-white/10 dark:hover:bg-white/15"
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
            >
              Contact me
              <FaArrowRightLong className="text-white/50 group-hover:translate-x-1 transition" />
            </a>
            <a
              className="group bg-white rounded-full w-fit flex items-center gap-3 py-[10px] px-6 font-semibold text-gray-900 hover:scale-105 transition shadow-xl shadow-black/20 active:scale-100 dark:bg-white/10 dark:text-white dark:font-[400] dark:hover:bg-white/15"
              href="Abraham John Resume_CV.pdf"
              download="Abraham John Resume_CV.pdf"
            >
              Download CV{" "}
              <FaDownload className="text-gray-500 text-sm dark:text-gray-400" />
            </a>
            <div className="flex gap-4 mt-2 sm:mt-0">
              <a
                className="bg-white rounded-full w-10 h-10 grid place-items-center text-gray-900 text-lg hover:scale-110 transition shadow-xl shadow-black/20 active:scale-105 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15"
                href="https://www.linkedin.com/in/Jabrahamjohns"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin />
              </a>
              <a
                className="bg-white rounded-full w-10 h-10 grid place-items-center text-gray-900 text-lg hover:scale-110 transition shadow-xl shadow-black/20 active:scale-105 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15"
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
