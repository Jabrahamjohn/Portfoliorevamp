import { Title } from "../components/main";
import { certificationsData, educationData } from "../libs/data";
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";
import { FaAward, FaGraduationCap } from "react-icons/fa6";

const statusColors: Record<string, string> = {
  Completed:
    "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  "In Progress":
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
  "Currently Participating":
    "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400",
};

const Certifications = () => {
  const { ref } = useScrollView("Certifications", 0.3);

  return (
    <section
      id="certifications"
      ref={ref}
      className="w-[90%] flex flex-col gap-10 text-center scroll-mt-28 sm:w-[70%] lg:w-1/2"
    >
      <Title title="Certifications & Education" />

      {/* Certifications */}
      {certificationsData.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400 mb-5 flex items-center justify-center gap-2">
            <FaAward /> Certifications
          </h3>
          <div className="flex flex-col gap-4">
            {certificationsData.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-xl px-6 py-4 shadow-md shadow-black/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div className="text-left">
                  <h4 className="font-semibold dark:text-white dark:font-normal">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {cert.issuer}
                    {cert.year && ` • ${cert.year}`}
                  </p>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium w-fit ${
                    statusColors[cert.status] || statusColors.Completed
                  }`}
                >
                  {cert.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {educationData.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-5 flex items-center justify-center gap-2">
            <FaGraduationCap /> Education
          </h3>
          <div className="flex flex-col gap-4">
            {educationData.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-xl px-6 py-4 shadow-md shadow-black/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div className="text-left">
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
    </section>
  );
};
export default Certifications;
