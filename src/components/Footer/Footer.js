import Logo from '../Logo/Logo';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div>
        <Logo />
        <p>Interaction design, accessibility, and prototyping.</p>
      </div>
      <div className="footer-links">
        <a href="https://www.linkedin.com/in/noahblaket" aria-label="LinkedIn">
          LinkedIn
        </a>
        <a href="https://github.com/NoahBlakeT" aria-label="GitHub">
          GitHub
        </a>
      </div>
      <div className="footer-meta">
        <span>Eindhoven, Netherlands</span>
        <span>Seeking an interaction design graduation internship</span>
      </div>
    </div>
  </footer>
);

export default Footer;
