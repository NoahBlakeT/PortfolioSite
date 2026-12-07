import { Link } from 'react-router-dom';
import { caseStudyUrl, spotlightProjects } from '../../spotlightProjects';
import './HomeHero.css';

const HomeHero = () => (
  <section className="hero section">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow">UX &amp; Interaction Design</p>
        <h1>Designing digital experiences around <em>what people need.</em></h1>
        <p className="lead">
          I study ICT at Fontys and I&apos;m looking for an interaction design
          graduation internship. I help teams decide what to build and work
          with them to design, develop, and test it.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" to="/work">View projects</Link>
          <Link className="btn ghost" to="/#contact">Let&apos;s talk</Link>
        </div>
      </div>

      <nav className="hero-clients" aria-label="Featured projects">
        {spotlightProjects.map((project) => project.inProgress ? (
          <span key={project.id} className="hero-client-link hero-client-pending" data-client={project.id}>
            <span className="hero-client-bubble"><img src={project.logoSrc} alt={project.label} /></span>
            <span className="project-status">In progress</span>
          </span>
        ) : (
          <Link
            className="hero-client-link"
            key={project.id}
            id={`hero-${project.id}`}
            to={caseStudyUrl(project.id)}
            state={{ startAtTop: true }}
            aria-label={`View case study: ${project.title}`}
          >
            <span className="hero-client-bubble" aria-hidden="true">
              {project.logoSrc ? <img src={project.logoSrc} alt="" /> : project.label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  </section>
);

export default HomeHero;
