import { useLayoutEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PrototypeSection from '../../components/FigmaEmbed/FigmaEmbed';
import ProjectSelector from '../../components/ProjectSelector/ProjectSelector';
import WorkHero from '../../components/WorkHero/WorkHero';
import WorkDetail, { WorkProjectHeading } from '../../components/WorkDetail/WorkDetail';
import { caseStudyUrl, spotlightProjects } from '../../spotlightProjects';
import { clientCaseStudies } from './clientCaseStudies';
import './WorkPage.css';

const PROJECT_IDS = spotlightProjects.map((project) => project.id);

const WorkPage = ({ onOpenLightbox }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const hash = location.hash.slice(1);
  const activeProject = PROJECT_IDS.includes(hash) ? hash : PROJECT_IDS[0];
  const previewDraft = process.env.NODE_ENV === 'development'
    && new URLSearchParams(location.search).get('preview') === activeProject;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.client = activeProject;
    return () => { delete root.dataset.client; };
  }, [activeProject]);

  const prototypes = {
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
        {activeSpotlight.inProgress && !previewDraft ? (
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
