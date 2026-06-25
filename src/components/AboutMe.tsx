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
          Software Engineering, Cybersecurity, Mathematics & Computer Science,
        </span>
        <br />
        My <i>favorite part of programming</i> is the problem solving. My go-to
        tech stack is{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          Python (Flask & Django), TailwindCSS, VSCode and Git.
        </span>
        . Currently open for Cybersecurity, Networking and Development
        roles.
        <br />
        <br />
        Gotta have a life outside profession — socially I'm into Swimming, Novels & Poetry, Motorsports and Martial Arts.{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          I'm a fanatic of continuous professional and personal development and learning
        </span>
        .
      </p>
    </motion.div>
  );
};
export default AboutMe;
