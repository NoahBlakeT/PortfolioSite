import './About.css';

const About = () => (
  <section id="about" className="section about glass-section" tabIndex={-1}>
    <div className="container about-grid">
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2>Interaction design with an ICT background</h2>
        <p className="lead">
          I study at Fontys University of Applied Sciences in Eindhoven. I design
          and build interactive experiences, and I can stay hands-on through
          final development, implementing and refining the interactions I help
          design.
        </p>
        <ul className="about-list">
          <li>Research and design with accessibility in mind.</li>
          <li>Concept development, prototyping, and implementation.</li>
          <li>Client collaboration and team planning through delivery.</li>
        </ul>
      </div>
      <div className="about-cards">
        <div className="mini-card skills-card" data-scroll-reveal="">
          <h3>Core skills</h3>
          <div className="tag-list">
            <span className="tag">Interaction design</span>
            <span className="tag">UX research</span>
            <span className="tag">Accessibility</span>
            <span className="tag">User testing</span>
            <span className="tag">UI design</span>
            <span className="tag">Wireframing</span>
            <span className="tag">Prototyping</span>
            <span className="tag">Scrum &amp; project coordination</span>
            <span className="tag">Figma</span>
            <span className="tag">React</span>
            <span className="tag">JavaScript</span>
            <span className="tag">HTML/CSS</span>
            <span className="tag">Chrome extensions</span>
            <span className="tag">Three.js</span>
            <span className="tag">C#</span>
            <span className="tag">Unity</span>
          </div>
        </div>
        <div className="mini-card about-education" data-scroll-reveal="">
          <h3>Education</h3>
          <ul className="education-list">
            <li>
              <span className="education-title">Bachelor HBO ICT</span>
              <span className="education-meta">Fontys University of Applied Sciences</span>
              <span className="education-status">In progress</span>
            </li>
            <li>
              <span className="education-title">Associate Degree ICT</span>
              <span className="education-meta">Fontys University of Applied Sciences</span>
            </li>
            <li>
              <span className="education-title">Propedeuse HBO ICT</span>
              <span className="education-meta">Fontys University of Applied Sciences</span>
            </li>
            <li>
              <span className="education-title">HAVO</span>
              <span className="education-meta">Amsterdam</span>
            </li>
          </ul>
        </div>
        <div className="mini-card about-languages" data-scroll-reveal="">
          <h3>Languages</h3>
          <dl className="language-list">
            <div>
              <dt>Dutch</dt>
              <dd>Native</dd>
            </div>
            <div>
              <dt>English</dt>
              <dd>Fluent</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
);

export default About;
