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
    relationship: 'UX/UI design internship',
    title: 'Philips MyShop',
    focus: 'Product discovery',
    logoSrc: philipsLogo,
    coverSrc: philipsBanner,
    tags: ['E-commerce', 'Product discovery'],
    role: 'UX/UI Design Intern',
    description: 'At Philips, I redesigned how employees browse and compare products in MyShop. Philips incorporated parts of my redesign into the store.'
  },
  {
    id: 'studio-krom',
    label: 'Studio Krom',
    relationship: 'Client project',
    title: 'Center',
    focus: 'Cognitive accessibility',
    logoSrc: kromLogo,
    coverSrc: kromBanner,
    tags: ['Accessibility', 'ADHD', 'Browser extension'],
    role: 'UX research, design and development',
    description: 'For Studio Krom, I helped design and build Center, a browser extension to help people with ADHD manage distractions online. Our team won Best Digital Accessibility Concept.'
  },
  {
    id: 'hulan',
    label: 'Hulan',
    relationship: 'Client project',
    title: 'Winkel Wijs',
    focus: 'Accessible learning',
    logoSrc: hulanLogo,
    coverSrc: hulanPreview,
    fullCoverSrc: hulanBanner,
    tags: ['Accessible learning', 'Visual design', 'Serious game'],
    role: 'Visual and interaction design',
    description: 'Our team made Winkel Wijs for Hulan to help children with learning disabilities practise everyday maths. I shaped the visuals and interactions to hold their attention while they shopped and counted out coins.'
  },
  {
    id: 'heijmans',
    inProgress: true,
    label: 'Heijmans',
    relationship: 'Client project',
    title: 'HeijdAR',
    focus: 'AR for maintenance',
    logoSrc: heijmansLogo,
    coverSrc: heijmansPreview,
    fullCoverSrc: heijmansBanner,
    tags: ['Maintenance data', 'Spatial interaction', 'Serious game'],
    role: 'Interaction design and development',
    description: 'I helped design and develop HeijdAR for Heijmans. Players scan rooms while hiding and finding virtual objects, giving maintenance teams a possible way to spot changes since construction.'
  }
];

export const caseStudyUrl = (id) => `/work#${id}`;
