import projectImg1 from '../assets/logistics.png';
import greenremedies from '../assets/greenremedies.png';
import projectImg2 from '../assets/audiophile.png';
import projectImg3 from '../assets/crappo.png';
import projectImg4 from '../assets/foodex.png';
import projectImg5 from '../assets/compressed/sirigurusinghsabha.png';
import compressedImg1 from '../assets/compressed/audiophile.jpg';
import compressedImg2 from '../assets/compressed/crappo.jpg';
import compressedImg3 from '../assets/compressed/foodex.jpg';
import compressedImg4 from '../assets/compressed/logisticsBlur.jpg';
import compressedImg5 from '../assets/compressed/sirigurusinghsabha.png';
import projectImg6 from '../assets/compressed/racnyali.png';
import projectImg7 from '../assets/compressed/bli.png';

export const navMenu = [
  { id: 1, title: 'Home', link: '#' },
  { id: 2, title: 'About', link: '#about' },
  { id: 3, title: 'Projects', link: '#projects' },
  { id: 4, title: 'Skills', link: '#skills' },
  { id: 5, title: 'Contact', link: '#contact' },
] as const;

export const projectsData = [
  {
    projectName: 'Green Remedies',
    description:
      'An open source internship project hosted by Enoverlab.com. Worked with a team of product managers, designers, and developers to build an ecommerce web app for herbal products',
    stackUsed: ['React', 'TailwindCSS', 'Figma', 'AOS library', 'Kinde Auth'],
    imageUrl: greenremedies,
    url: 'https://thegreenremedies.com',
    compressedImg: '',
  },
  {
    projectName: 'Transit flow Logististcs',
    description:
      'A fully responsive landing page for a logistics company (TransitFlow)',
    stackUsed: ['React', 'TailwindCSS', 'Figma'],
    imageUrl: projectImg1,
    url: 'https://transit-flow-logistics.netlify.app',
    compressedImg: compressedImg1,
  },
  {
    projectName: 'Audiophile E-commerce',
    description:
      'A fully responsive and functional e-commerce website for a company that sells hadphones, earphones, and speakers',
    stackUsed: ['React', 'TailwindCSS', 'Framer Motion', 'Figma'],
    imageUrl: projectImg2,
    url: 'https://audiophile-estore.netlify.app',
    compressedImg: compressedImg2,
  },
  {
    projectName: 'Crappo Cryptocurrency',
    description:
      'A fully responsive landing page for a crypto currency website.',
    stackUsed: ['HTML', 'CSS', 'JavaScript'],
    imageUrl: projectImg3,
    url: 'https://crappo-crypto-page.netlify.app',
    compressedImg: compressedImg3,
  },
  {
    projectName: 'FoodEx Restaurant',
    description:
      'A fully responsive static landing page for a restaurant (foodex). Users can view the restaurant menu, chefs, and also blog post uploaded by the restaurant',
    stackUsed: ['HTML', 'CSS', 'JavaScript'],
    imageUrl: projectImg4,
    url: 'https://foodex-restaurant.netlify.app',
    compressedImg: compressedImg4,
  },
  {
    projectName: 'Gurdwara Siri Guru Singh Sabha Mombasa',
    description: 'a website for a Sikh temple, providing information about the temple, events, services, and community activities.',
    stackUsed: ['React', 'TailwindCSS', 'TypeScript'],
    imageUrl: projectImg5,
    url: 'https://sirigurusinghsabha.vercel.app/',
    compressedImg: compressedImg5,
  },
  {
    projectName: 'Racnyali',
    description: 'A nonprofit organization website for the rotact nyali group showcasing their projects and about.',
    stackUsed: ['React', 'TailwindCSS', 'TypeScript'],
    imageUrl: projectImg6,
    url: 'https://rotaractnyali.org/',
    compressedImg: 'comporessedImg6',
  },
  {
    projectName: 'Bada langauage institute',
    description: 'A Learning management system and website for the Bada language institute, providing information about the institute, courses, and events.',
    stackUsed: ['Wix Studio'],
    imageUrl: projectImg7,
    url: 'https://www.badaglobal-bli.com/',
    compressedImg: 'compressedImg7',
  },
  
] as const;

export const skillsData = [
  'Cyber Security', 'information Security', 'Network Security', 'IT Security & Support',
  'HTML',
  'JavaScript',
  'TailwindCSS',
  'Flask','Python',
  'Framer Motion',
  'NextJS',
  'Wix Studio',
  'Wordpress',
  'React',
  'TypeScript',
  'Git/Github',
  'Web Development: Frontend, Backend, Performance, SEO]',
] as const;