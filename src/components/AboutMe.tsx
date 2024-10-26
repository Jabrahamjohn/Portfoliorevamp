import { Title } from '../components/main';
import { useScrollView } from '../libs/hooks';
import { motion } from 'framer-motion';

const AboutMe = () => {
  const { ref } = useScrollView('About');

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
      }}
      ref={ref}
      className='scroll-mt-28 relative flex flex-col gap-8 w-[88%] m-auto items-center text-center sm:w-3/4 lg:w-1/2'
      id='about'
    >
      <Title title='About Me' />
      <p className='text-lg dark:text-white/70 dark:font-[200] sm:px-6 lg:px-0 '>
        An experienced{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          Fullstack Developer,
        </span>{' '}
        SecurityAnalyst, and OpenSource enthusiast.
        <br /> With degrees in{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          Software Enginering, Cybersecurity, Mathematics & ComputerScience,
        </span>
        <br />
        My <i>favorite part of programming</i> is the problem solving. My go to
        Techstack is{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          Python (Flask & Django),TailwindCss,Vscode and Git.
        </span>
        . currently Open for CyberSecurtiy, Ntworking and Development
        roles.
        <br />
        <br />
        Gotta have a life outside profession and Socially I'm into Swimming, Novel & Poetry, Motorsports and Martials.{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          I'm a fanatic of continous professional and personal Development and Learning
        </span>
        .
      </p>
    </motion.div>
  );
};
export default AboutMe;
