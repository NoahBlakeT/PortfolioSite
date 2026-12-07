import './WorkHero.css';

const WorkHero = () => (
  <section className="section work-hero">
    <div className="container work-hero-grid">
      <div>
        <h1>Selected work</h1>
        <p className="lead">
          My UX internship at Philips and three client projects in
          accessibility, learning, and building maintenance.
        </p>
      </div>
      <div className="work-hero-card">
        <p className="eyebrow">What I contribute</p>
        <ul className="work-hero-list">
          <li>Research to decide what to solve</li>
          <li>Accessible interaction design and hands-on development</li>
          <li>User testing and a clear rationale for decisions</li>
        </ul>
      </div>
    </div>
  </section>
);

export default WorkHero;
