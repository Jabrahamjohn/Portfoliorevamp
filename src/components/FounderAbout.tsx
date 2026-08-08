import { Title } from "../components/main";
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaUserTie, FaBuildingColumns, FaShieldHalved, FaCodeBranch } from "react-icons/fa6";

const FounderAbout = () => {
  const { ref } = useScrollView("About");

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      ref={ref}
      className="scroll-mt-28 flex flex-col gap-8 w-[92%] sm:w-4/5 lg:w-3/5 max-w-4xl m-auto items-center text-center"
      id="founder"
    >
      <Title title="System 01 — The Founder" />

      <div className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/5 flex flex-col gap-6 text-left">
        {/* Core Profile Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.08] dark:border-white/10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400 flex items-center gap-2 mb-1">
              <FaUserTie /> Founder &amp; Principal Consultant
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              Abraham John (AJ)
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Technology Practice: <strong className="text-gray-900 dark:text-white font-semibold">AJNETWORKS</strong> • Location: Kenya
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/30 text-xs font-semibold rounded-full">
              Systems &amp; Security
            </span>
          </div>
        </div>

        {/* Narrative Paragraphs */}
        <p className="text-base leading-relaxed text-gray-700 dark:text-white/80 font-normal">
          I am <span className="font-semibold text-gray-900 dark:text-white">Abraham John</span>, a Technology Founder, Systems Architect, and Security Analyst. Through my consulting practice <strong className="text-cyan-700 dark:text-cyan-400 font-semibold">AJNETWORKS</strong>, I partner with organizations to turn complex operational problems into secure, resilient digital infrastructure.
        </p>

        <p className="text-base leading-relaxed text-gray-700 dark:text-white/80 font-normal">
          My background spans software engineering, network administration, and cybersecurity practice. I don't treat security as an isolated audit exercise; I treat it as an essential dimension of systems architecture, software engineering, and business execution.
        </p>

        {/* Key Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-black/5 dark:border-white/10 flex flex-col gap-1">
            <div className="text-cyan-600 dark:text-cyan-400 text-lg mb-1">
              <FaBuildingColumns />
            </div>
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Technology Leadership</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Strategic architecture &amp; business/technology alignment.</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-black/5 dark:border-white/10 flex flex-col gap-1">
            <div className="text-cyan-600 dark:text-cyan-400 text-lg mb-1">
              <FaCodeBranch />
            </div>
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Systems Engineering</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Full-stack development, DB design &amp; infrastructure operations.</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-black/5 dark:border-white/10 flex flex-col gap-1">
            <div className="text-cyan-600 dark:text-cyan-400 text-lg mb-1">
              <FaShieldHalved />
            </div>
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Cybersecurity Analysis</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Threat analysis, access control, auditability &amp; hardening.</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default FounderAbout;
