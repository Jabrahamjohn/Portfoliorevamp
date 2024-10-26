import Heading from '../components/Heading';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className='w-full h-screen bg-[#1e1e1e] flex flex-col gap-8 p-5 overflow-scroll pb-16 sm:pb-0 sm:overflow-scroll sm:p-16 lg:p-12  lg:w-1/2'>
      <Heading title='about me' />
      <motion.div
        initial={{ y: -10000 }}
        animate={{ y: 0 }}
        transition={{
          type: 'linear',
          duration: 0.7,
          delay: 0.8,
          ease: [0.2, 0.71, 0.2, 1.01],
        }}
        className='flex flex-col gap-8 text-[#A79F9F] font-lexend leading-9 text-base mx-4 sm:mx-0 sm:text-[1.35rem] lg:leading-8 lg:text-sm'
      >
        <p>
          HI! I go by Abraham John,  A software engineeer and Security Analyst.
          <br />
          My educational background spans from Bsc.Mathematics and computer Science to Cybersceurity and information systems Security.
          <br />
          With over 4 years in the Technological Field, I have Experience in the following apsects:
          <li> IT Support </li>
          <li> Virtual Assistance </li>
          <li> Software Engineering </li>
          <li> Information Systems Security </li>
          <li> CyberSeurity Analyst </li>
          <li> Project Management </li>
          <br />
          <br />
          I am open to internships, junior frontend roles, and also
          collaborating on web development projects.
        </p>
        <p className='mb-10 lg:mb-5'>
          - Technical Skills: Fullstack Web Development, Ethical Hacking and Python; Currently exploring React and Wordpress
          <br />- Soft Skills: collaboration,
        </p>
      </motion.div>
      <Button link='/contact' title='Contact Me' />
    </div>
  );
};
export default About;
