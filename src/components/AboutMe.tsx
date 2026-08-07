import { Title } from "../components/main";
import { useScrollView } from "../libs/hooks";
import { motion } from "framer-motion";

const AboutMe = () => {
  const { ref } = useScrollView("About");

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
      }}
      ref={ref}
      className="scroll-mt-28 relative flex flex-col gap-8 w-[88%] m-auto items-center text-center sm:w-3/4 lg:w-1/2"
      id="about"
    >
      <Title title="About Me" />
      <p className="text-lg dark:text-white/70 dark:font-[200] sm:px-6 lg:px-0">
        I'm{" "}
        <span className="font-semibold dark:font-normal dark:text-white">
          Abraham John (AJ)
        </span>
        , a Security Analyst and Cybersecurity Specialist based in Kenya. My
        background in software engineering and systems architecture gives me a
        practical understanding of how systems are built — and how they can be
        secured, broken, and hardened.
      </p>
      <p className="text-lg dark:text-white/70 dark:font-[200] sm:px-6 lg:px-0">
        I work at the intersection of{" "}
        <span className="font-semibold dark:font-normal dark:text-white">
          cybersecurity, systems engineering, and application development
        </span>
        . I've built production systems with role-based access control, audit
        trails, and governance workflows — and I analyze how security controls
        protect real organizations and their data.
      </p>
      <p className="text-lg dark:text-white/70 dark:font-[200] sm:px-6 lg:px-0">
        Currently deepening my cybersecurity specialization through the{" "}
        <span className="font-semibold dark:font-normal dark:text-cyan-400">
          CyberShujaa 30 Days to Hire Challenge
        </span>{" "}
        and hands-on security labs. Outside of tech, I'm into swimming, novels
        &amp; poetry, motorsports, and martial arts.
      </p>
    </motion.div>
  );
};
export default AboutMe;
