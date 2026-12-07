import './SkipLink.css';

const skipToMain = (event) => {
  const main = document.getElementById('main');
  if (main) {
    event.preventDefault();
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  }
};

const SkipLink = () => (
  <a className="skip-link" href="#main" onClick={skipToMain}>
    Skip to content
  </a>
);

export default SkipLink;
