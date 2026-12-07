import { useLayoutEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PrototypeSection from '../../components/FigmaEmbed/FigmaEmbed';
import ProjectSelector from '../../components/ProjectSelector/ProjectSelector';
import WorkHero from '../../components/WorkHero/WorkHero';
import WorkDetail, { WorkProjectHeading } from '../../components/WorkDetail/WorkDetail';
import { caseStudyUrl, spotlightProjects } from '../../spotlightProjects';
import { clientCaseStudies } from './clientCaseStudies';
import kromAffinityMapPreview from '../../assets/images/previews/krom-research.webp';
import kromAffinityMap from '../../assets/images/affinity map krom.jpg';
import kromUiPrototype from '../../assets/images/krom ui prototype.png';
import kromUiHover from '../../assets/images/Timer Hover.png';
import kromStoryboardPreview from '../../assets/images/previews/storyboard.webp';
import kromStoryboard from '../../assets/images/Storyboard krom.png';
import kromGuidelines from '../../assets/images/image (5).png';
import philipsMyshopper from '../../assets/images/Myshopper.png';
import philipsL2 from '../../assets/images/Website Philips L2.png';
import philipsSketchesPreview from '../../assets/images/previews/philips-sketches.webp';
import philipsSketches from '../../assets/images/Sketches.png';
import philipsAffinityMapPreview from '../../assets/images/previews/philips-research.webp';
import philipsAffinityMap from '../../assets/images/Frame 50.png';
import './WorkPage.css';
import paperPrototype from '../../assets/images/hulan-paper-prototype.webp';
import paperPrototypePreview from '../../assets/images/previews/hulan-paper-prototype.webp';
import moodboard from '../../assets/images/hulan-moodboard.webp';
import moodboardPreview from '../../assets/images/previews/hulan-moodboard.webp';
import hulanGameplay from '../../assets/video/winkel-wijs-gameplay.mp4';
import hulanPoster from '../../assets/video/winkel-wijs-poster.webp';
import heijmansScoringFlow from '../../assets/images/heijmans-scoring-flow.webp';
import heijmansScoringFlowPreview from '../../assets/images/previews/heijmans-scoring-flow.webp';
import heijmansUiSketches from '../../assets/images/heijmans-ui-sketches.webp';
import heijmansUiSketchesPreview from '../../assets/images/previews/heijmans-ui-sketches.webp';

const PROJECT_IDS = spotlightProjects.map((project) => project.id);

const WorkPage = ({ onOpenLightbox }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const hash = location.hash.slice(1);
  const activeProject = PROJECT_IDS.includes(hash) ? hash : PROJECT_IDS[0];

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.client = activeProject;
    return () => { delete root.dataset.client; };
  }, [activeProject]);

  const kromMedia = [
    {
      id: 'krom-ui',
      images: [
        {
          id: 'krom-main-menu',
          title: 'Main menu',
          summary: 'All five focus tools in one place.',
          src: kromUiPrototype,
          alt: 'Center main menu with five focus tools around a central button',
          allowZoom: true
        },
        {
          id: 'krom-menu-hover',
          title: 'Main menu hover state',
          summary: 'Hovering over a tool shows its name and what it does.',
          src: kromUiHover,
          alt: 'Main menu with the clock icon highlighted and its name and description shown below.',
          allowZoom: true
        }
      ]
    },
    {
      id: 'krom-research',
      title: 'Affinity mapping session',
      summary: 'Themes from the research that helped us decide what to design for.',
      src: kromAffinityMap,
      previewSrc: kromAffinityMapPreview,
      allowZoom: true,
      alt: 'Affinity mapping board used for research synthesis'
    },
    {
      id: 'krom-storyboard',
      title: 'Storyboard',
      summary: 'When someone might reach for the extension while browsing.',
      src: kromStoryboard,
      previewSrc: kromStoryboardPreview,
      alt: 'Storyboard for the Studio Krom concept'
    },
    {
      id: 'krom-guidelines',
      title: 'Design guidelines',
      summary: 'The accessibility decisions that guided the interface.',
      src: kromGuidelines,
      alt: 'Studio Krom design guidelines'
    }
  ];

  const philipsMedia = [
    {
      id: 'philips-l2',
      title: 'Product category redesign',
      summary: 'The redesigned page helps shoppers see what sets similar products apart.',
      wide: true,
      src: philipsL2,
      allowZoom: true,
      alt: 'Philips MyShop product category page redesign'
    },
    {
      id: 'philips-myshopper',
      title: 'MyShopper assistant',
      summary: 'An assistant concept for shoppers who want help choosing a product.',
      src: philipsMyshopper,
      alt: 'Philips MyShopper assistant concept'
    },
    {
      id: 'philips-sketches',
      title: 'Sketches',
      summary: 'Early ideas for how shoppers could browse and compare products.',
      src: philipsSketches,
      previewSrc: philipsSketchesPreview,
      allowZoom: true,
      alt: 'Early sketches for Philips MyShop'
    },
    {
      id: 'philips-affinity-map',
      title: 'Affinity map',
      summary: 'How I grouped what I learned about the employee shopping experience.',
      src: philipsAffinityMap,
      previewSrc: philipsAffinityMapPreview,
      allowZoom: true,
      alt: 'Philips MyShop affinity map'
    }
  ];

  const prototypes = {
    hulan: {
      title: 'Winkel Wijs gameplay',
      description: 'Watch a round of Winkel Wijs, from choosing a level in the supermarket aisle to counting out coins at the checkout.',
      video: hulanGameplay,
      poster: hulanPoster
    },
    'studio-krom': {
      title: 'Studio Krom prototype',
      description:
        'Try the menu and focus tools in the Center prototype.',
      embedUrl:
        'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FglM80AdHJLQWrTDqw6iGZN%2FCenter-Prototype%3Fnode-id%3D288-876%26t%3DKerX1sYvjOi6IBEt-0%26scaling%3Dscale-down-width%26content-scaling%3Dfixed%26page-id%3D0%253A1%26starting-point-node-id%3D288%253A876%26hide-ui%3D1',
      aspectRatio: '1920 / 1080'
    },
    philips: {
      title: 'Philips MyShop prototype',
      description:
        'Try browsing and comparing products, or explore the MyShopper assistant concept.',
      embedUrl:
        'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F7xniDWuhETUNuT4JBzEOev%2FPhilips-Myshop-Prototype-V1.2--Current-%3Fnode-id%3D326-60%26t%3DGEwLpXoZniRFFy3S-0%26scaling%3Dscale-down-width%26content-scaling%3Dfixed%26page-id%3D236%253A3%26hide-ui%3D1',
      aspectRatio: '1280 / 834'
    }
  };

  const activeDetails = clientCaseStudies[activeProject];
  const activeSpotlight = spotlightProjects.find((project) => project.id === activeProject);
  const projectMedia = {
    philips: philipsMedia,
    'studio-krom': kromMedia,
    hulan: [
      {
        id: 'hulan-paper-prototype',
        title: 'Paper prototype',
        src: paperPrototype,
        previewSrc: paperPrototypePreview,
        allowZoom: true,
        alt: 'A cardboard shopping basket beside price tags, numbered tiles, and handwritten feedback cards.',
        summary: 'The basket, price tags and feedback cards let us walk through a turn and decide when the game should respond.'
      },
      {
        id: 'hulan-moodboard',
        title: 'Visual direction moodboard',
        src: moodboard,
        previewSrc: moodboardPreview,
        allowZoom: true,
        alt: 'Scenes from games and TV shows grouped by gameplay, camera view and task feedback, alongside photos of supermarket aisles, price labels and euro coins.',
        summary: 'Game and TV references helped me explore what would hold a child’s attention. Supermarket signs, shelves and euro coins grounded the game in a shop they might recognise.'
      }
    ],
    heijmans: [
      {
        id: 'heijmans-scoring-flow',
        title: 'A round from both players’ perspectives',
        summary: 'I mapped the hider’s and seeker’s paths side by side to show how one player’s choice of hiding spot shapes the other’s search. I marked where each would earn points along the way.',
        src: heijmansScoringFlow,
        previewSrc: heijmansScoringFlowPreview,
        alt: 'Flowchart branching at role selection. The hider recognises or maps a room and places a crate. The seeker follows the radar, finds the crate and scans it. Highlighted steps show proposed rewards.',
        allowZoom: true
      },
      {
        id: 'heijmans-ui-sketches',
        title: 'Guiding players through the room',
        summary: 'I sketched what each player needed from the interface while looking around the room. For the hider, that meant seeing where an object would go before placing it. For the seeker, it meant knowing where to look next.',
        src: heijmansUiSketches,
        previewSrc: heijmansUiSketchesPreview,
        alt: 'Hand-drawn phone screens for choosing a role, placing an egg or trap, searching in AR and viewing a collection or leaderboard.',
        allowZoom: true
      }
    ]
  };
  const activeMedia = projectMedia[activeProject] ?? (activeSpotlight?.coverSrc ? [
    {
      id: `${activeProject}-cover`,
      title: 'Project cover',
      alt: `${activeSpotlight.label} logo on the project cover`,
      src: activeSpotlight.fullCoverSrc || activeSpotlight.coverSrc,
      previewSrc: activeSpotlight.coverSrc,
      wide: true,
      cover: true
    }
  ] : []);
  const prototype = prototypes[activeProject];

  const handleSelect = (id) => {
    if (id === activeProject) {
      return;
    }

    navigate(caseStudyUrl(id));
  };

  return (
    <main id="main" className="page work-page" tabIndex={-1}>
      <WorkHero />
      <div id={activeProject} tabIndex={-1}>
        <ProjectSelector
          projects={spotlightProjects}
          activeProject={activeProject}
          onSelect={handleSelect}
        />
        {activeSpotlight.inProgress ? (
          <section className="section glass-section case-study-pending" data-client={activeProject}>
            <div className="container">
              <p className="eyebrow">Case study in progress</p>
              <WorkProjectHeading project={activeSpotlight} />
              <p className="lead">{activeDetails.introduction}</p>
            </div>
          </section>
        ) : (
          <div key={activeProject}>
            <WorkDetail
              {...activeDetails}
              project={activeSpotlight}
              mediaItems={activeMedia}
              onOpenLightbox={onOpenLightbox}
            />
            {prototype && <PrototypeSection {...prototype} />}
          </div>
        )}
      </div>
    </main>
  );
};

export default WorkPage;
