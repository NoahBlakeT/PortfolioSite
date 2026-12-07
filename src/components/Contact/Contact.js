import './Contact.css';

const Contact = () => (
  <section id="contact" className="section contact" tabIndex={-1}>
    <div className="container">
      <div className="contact-card">
        <div>
          <h2>Get in touch</h2>
          <p className="lead">I&apos;m based in Eindhoven and looking for an interaction design graduation internship.</p>
        </div>
        <div className="contact-actions">
          <a className="btn primary" href="mailto:nb.toumi@student.fontys.nl">
            Email me
          </a>
          <a className="btn ghost" href="tel:+31632819070">
            Call me
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
