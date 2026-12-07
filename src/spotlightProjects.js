import philipsLogo from './assets/images/philips_logo.jpg';
import philipsBanner from './assets/images/previews/philips.webp';
import kromLogo from './assets/images/studiokrom_logo.png';
import kromBanner from './assets/images/previews/studio-krom.webp';
import hulanLogo from './assets/images/hulan-icon.png';
import hulanPreview from './assets/images/previews/hulan.webp';
import hulanBanner from './assets/images/hulan-banner.png';
import heijmansLogo from './assets/images/heijmans-icon.png';
import heijmansPreview from './assets/images/previews/heijmans.webp';
import heijmansBanner from './assets/images/heijmans-banner.png';

export const spotlightProjects = [
  {
    id: 'philips',
    label: 'Philips',
    title: 'Philips MyShop',
    focus: 'Product discovery',
    logoSrc: philipsLogo,
    coverSrc: philipsBanner,
    tags: ['Internship', 'E-commerce', 'Product discovery'],
    role: 'UX/UI Design Intern',
    description: 'Redesigned how employees browse and compare products in MyShop. Philips incorporated parts of the work.'
  },
  {
    id: 'studio-krom',
    label: 'Studio Krom',
    title: 'Studio Krom',
    focus: 'Cognitive accessibility',
    logoSrc: kromLogo,
    coverSrc: kromBanner,
    tags: ['Accessibility', 'ADHD', 'Browser extension'],
    role: 'UX research, design and development',
    description: 'A browser extension to help people with ADHD focus online. The team won Best Digital Accessibility Concept.'
  },
  {
    id: 'hulan',
    label: 'Hulan',
    title: 'Hulan',
    focus: 'Accessible learning',
    logoSrc: hulanLogo,
    coverSrc: hulanPreview,
    fullCoverSrc: hulanBanner,
    tags: ['Accessible learning', 'Visual design', 'Serious game'],
    role: 'Visual and interaction design',
    description: 'A supermarket game designed to help children with learning disabilities practise everyday maths.'
  },
  {
    id: 'heijmans',
    inProgress: true,
    label: 'Heijmans',
    title: 'Heijmans',
    focus: 'AR for maintenance',
    logoSrc: heijmansLogo,
    coverSrc: heijmansPreview,
    fullCoverSrc: heijmansBanner,
    tags: ['Maintenance data', 'Spatial interaction', 'Serious game'],
    role: 'Interaction design and development',
    description: 'A shared AR hide-and-seek game exploring how play could help Heijmans keep its building plans up to date.'
  }
];

export const caseStudyUrl = (id) => `/work#${id}`;
