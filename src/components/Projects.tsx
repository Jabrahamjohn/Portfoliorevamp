"use client";
import React from "react";
import SingleProject from "./SingleProject";
import Title from "./Title";
import engineeringData from "../../content/engineering.json";
const projectsData = engineeringData.projects;
import { useScrollView } from "../libs/hooks";

const Projects = () => {
  const { ref } = useScrollView("Projects", 0.05);

  const securityProjects = projectsData.filter(
    (p) => p.category === "security" || p.category === "security-engineering",
  );
  const professionalProjects = projectsData.filter(
    (p) => p.category === "professional",
  );
  const demoProjects = projectsData.filter(
    (p) => p.category === "demonstration",
  );

  return (
    <section
      ref={ref}
      className="scroll-mt-28 relative flex flex-col gap-8 w-[90%] m-auto items-center text-center sm:w-[70%] lg:w-[55%]"
      id="projects"
    >
      <Title title="Projects" />

      {/* Security & Cybersecurity Projects */}
      {securityProjects.length > 0 && (
        <div className="w-full">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400 mb-6">
            Security &amp; Cybersecurity
          </h3>
          <div className="relative w-full flex flex-col gap-7 sm:gap-10">
            {securityProjects.map((project, i) => (
              <React.Fragment key={i}>
                <SingleProject {...project} />
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Professional Projects */}
      {professionalProjects.length > 0 && (
        <div className="w-full mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-6">
            Professional Engineering
          </h3>
          <div className="relative w-full flex flex-col gap-7 sm:gap-10">
            {professionalProjects.map((project, i) => (
              <React.Fragment key={i}>
                <SingleProject {...project} />
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Demonstration Projects */}
      {demoProjects.length > 0 && (
        <div className="w-full mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-6">
            Development Demonstrations
          </h3>
          <div className="relative w-full flex flex-col gap-7 sm:gap-10">
            {demoProjects.map((project, i) => (
              <React.Fragment key={i}>
                <SingleProject {...project} />
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
export default Projects;

