import './ProjectSelector.css';

const ProjectSelector = ({ projects, activeProject, onSelect }) => (
  <div className="project-selector">
    <div className="container">
      <div className="project-selector-controls" role="group" aria-label="Case studies">
        {projects.map((project) => (
          <button
            key={project.id}
            id={`select-${project.id}`}
            type="button"
            className="project-selector-btn"
            data-client={project.id}
            disabled={project.inProgress}
            aria-label={project.inProgress ? `${project.label}, work in progress` : project.label}
            aria-pressed={activeProject === project.id}
            onClick={() => onSelect(project.id)}
          >
            {project.logoSrc && <img src={project.logoSrc} alt="" width="32" height="32" />}
            <span>{project.label}</span>
            {project.inProgress && <small className="project-status">In progress</small>}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectSelector;
