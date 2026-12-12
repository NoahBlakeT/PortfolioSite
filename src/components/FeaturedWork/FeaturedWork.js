import { Link } from 'react-router-dom';
import { caseStudyUrl, spotlightProjects } from '../../spotlightProjects';
import SectionHead from '../SectionHead/SectionHead';
import './FeaturedWork.css';

const FeaturedWork = () => (
  <section id="work" className="section work glass-section">
    <div className="container">
      <SectionHead title="Featured work" />

      <div className="project-grid">
        {spotlightProjects.map((project) => {
          const Card = project.inProgress ? 'article' : Link;
          const linkProps = project.inProgress ? {} : {
            to: caseStudyUrl(project.id),
            'aria-label': `View ${project.label} case study: ${project.title}`
          };
          return (
            <Card
              key={project.id}
              id={`featured-${project.id}`}
              className={`project-card project-card--${project.id}${project.inProgress ? ' project-card--pending' : ''}`}
              data-client={project.id}
              data-scroll-reveal=""
              {...linkProps}
            >
              <div className="project-cover">
                {project.coverSrc ? (
                  <img src={project.coverSrc} alt="" loading="lazy" decoding="async" />
                ) : (
                  <div className="project-cover-name" aria-hidden="true">
                    <span>{project.label}</span>
                    <span>{project.focus}</span>
                  </div>
                )}
                {project.inProgress && <span className="project-card-status">Work in progress</span>}
              </div>
              <div className="project-body">
                <div className="project-heading">
                  {project.logoSrc && (
                    <span className="project-logo" aria-hidden="true">
                      <img src={project.logoSrc} alt="" />
                    </span>
                  )}
                  <div className="project-title-line">
                    <h3 className="project-title">{project.label}</h3>
                    <p className="project-client-credit">{project.relationship}</p>
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <div className="project-meta">
                  <div>
                    <span className="meta-label">Role</span>
                    <span className="meta-value">{project.role}</span>
                  </div>
                  {!project.inProgress && (
                    <span className="text-link">View case study <span aria-hidden="true">&rarr;</span></span>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturedWork;
