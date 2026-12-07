import SectionHead from '../SectionHead/SectionHead';
import './Archive.css';

const projects = [
  {
    title: 'Recall',
    focus: 'A puzzle adventure in VR',
    role: 'Interaction design, prototyping, and playtesting'
  },
  {
    title: 'Branding Project - Studio Myo',
    focus: 'Visual identity with 3D assets',
    role: 'Brand and UX design'
  },
  {
    title: 'Portfolio Website Development',
    focus: 'Portfolio with an interactive 3D web experience',
    role: 'UX design and front-end development'
  },
  {
    title: 'Todo List Application',
    focus: 'A web app for organising tasks',
    role: 'Front-end development'
  },
];

const Archive = () => (
  <section id="project-archive" className="section archive">
    <div className="container">
      <SectionHead title="Additional work" />
      <ul className="archive-list">
        {projects.map(({ title, focus, role }) => (
          <li key={title}>
            <div>
              <h3>{title}</h3>
              <p>{focus}</p>
            </div>
            <div>
              <span className="meta-label">Role</span>
              <p>{role}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Archive;
