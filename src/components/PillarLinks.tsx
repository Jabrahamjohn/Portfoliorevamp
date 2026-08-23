"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCodeBranch, FaShieldHalved, FaBuildingColumns, FaCertificate, FaArrowRightLong } from "react-icons/fa6";

const pillars = [
  {
    title: "Engineering",
    description: "Systems architecture, full-stack web applications, and backend API design.",
    href: "/engineering",
    icon: <FaCodeBranch className="text-4xl text-cyan-600 dark:text-cyan-400" />,
    bgClass: "from-cyan-500/10 to-transparent",
  },
  {
    title: "Cybersecurity",
    description: "Threat hunting, vulnerability assessment, and security operations labs.",
    href: "/cybersecurity",
    icon: <FaShieldHalved className="text-4xl text-emerald-600 dark:text-emerald-400" />,
    bgClass: "from-emerald-500/10 to-transparent",
  },
  {
    title: "AJNETWORKS",
    description: "Technology leadership, business alignment, and consulting methodology.",
    href: "/ajnetworks",
    icon: <FaBuildingColumns className="text-4xl text-indigo-600 dark:text-indigo-400" />,
    bgClass: "from-indigo-500/10 to-transparent",
  },
  {
    title: "Certifications",
    description: "Professional credentials, compliance evidence, and continuous learning.",
    href: "/certifications",
    icon: <FaCertificate className="text-4xl text-orange-600 dark:text-orange-400" />,
    bgClass: "from-orange-500/10 to-transparent",
  }
];

const PillarLinks = () => {
  return (
    <section className="w-[92%] sm:w-4/5 lg:w-3/5 max-w-5xl m-auto py-16 flex flex-col gap-10 items-center">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Core Practice Areas</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          Explore my portfolio through these four specialized pillars, demonstrating a holistic approach to secure, scalable technology.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Link
              href={pillar.href}
              className={`group flex flex-col justify-between h-full p-8 rounded-3xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden bg-gradient-to-br ${pillar.bgClass} hover:-translate-y-1`}
            >
              <div className="flex flex-col gap-4 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-900 shadow-sm border border-black/5 dark:border-white/10 flex items-center justify-center mb-2">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              
              <div className="mt-8 flex items-center text-sm font-semibold text-gray-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors relative z-10">
                Explore {pillar.title} 
                <FaArrowRightLong className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PillarLinks;
