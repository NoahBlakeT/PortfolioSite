import SectionHead from '../SectionHead/SectionHead';
import './Process.css';

const Process = () => (
  <section id="process" className="section process">
    <div className="container">
      <SectionHead
        title="How I work"
        lead="I work independently and with teams, from early research through development."
      />
      <div className="process-grid">
        <div className="process-card" data-scroll-reveal="">
          <span className="step">01</span>
          <h3>Discover</h3>
          <p>I find out who the work is for and what would help them.</p>
        </div>
        <div className="process-card" data-scroll-reveal="">
          <span className="step">02</span>
          <h3>Define</h3>
          <p>I decide what to solve first and why.</p>
        </div>
        <div className="process-card" data-scroll-reveal="">
          <span className="step">03</span>
          <h3>Design</h3>
          <p>I shape the idea into something people can try.</p>
        </div>
        <div className="process-card" data-scroll-reveal="">
          <span className="step">04</span>
          <h3>Develop</h3>
          <p>I build, test, and improve the solution.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Process;
