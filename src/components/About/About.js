import './About.css';

const About = () => (
  <section id="about" className="section about glass-section" tabIndex={-1}>
    <div className="container about-grid">
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2>Interaction design with an ICT background</h2>
        <p className="lead">
          I’m interested in what people pay attention to. For Studio Krom, that
          meant helping someone return to a task after a distraction. For Hulan,
          it meant making a supermarket game lively enough to hold a child’s
          interest while they counted coins.
        </p>
        <p className="lead">
          I also build what I design. I took the menu for Studio Krom’s browser
          extension from early interviews through to a working interface in React.
          For Heijmans, I developed the hide-and-seek interactions in Unity and
          coordinated the team as Scrum Master.
        </p>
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
