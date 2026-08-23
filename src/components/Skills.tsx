"use client";
import Title from "./Title";
import engineeringData from "../../content/engineering.json";
const skillCategories = engineeringData.skills;
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";

const Skills = () => {
  const { ref } = useScrollView("Skills", 0.3);
  const fadeInAnimationVariants = {
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.04 * index,
      },
    }),
  };

  let globalIndex = 0;

  return (
    <section
      id="skills"
      ref={ref}
      className="w-[90%] flex flex-col gap-10 text-center scroll-mt-28 sm:w-[70%] lg:w-1/2"
    >
      <Title title="Skills" />
      <div className="flex flex-col gap-8">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400 mb-4">
              {category.title}
            </h3>
            <div className="flex justify-center gap-3 flex-wrap">
              {category.skills.map((skill) => {
                const currentIndex = globalIndex++;
                return (
                  <motion.div
                    key={skill}
                    className="bg-white px-4 py-1.5 border border-black/[0.08] shadow-md shadow-black/10 rounded-md text-sm dark:bg-white/10 dark:font-[300] dark:text-white dark:border-white/5"
                    variants={fadeInAnimationVariants}
                    initial="initial"
                    whileInView="animate"
                    custom={currentIndex}
                    viewport={{ once: true }}
                  >
                    {skill}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Skills;

