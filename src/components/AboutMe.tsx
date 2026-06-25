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
          Systems Architect and Technology Integration Consultant
        </span>{' '}
        with 5+ years of experience delivering secure digital systems across corporate environments.
        <br /> I bridge the gap between{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          software delivery, cybersecurity, and business execution.
        </span>
        <br />
        My expertise spans{' '}
        <span className='font-semibold dark:font-normal dark:text-white'>
          Full-Stack Development (Python, Django, React, TypeScript),
        </span>{' '}
        Systems Integration, and Infrastructure Optimization. I am passionate about DevSecOps, compliance-aware system design, and building scalable architectures.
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
