import './FigmaEmbed.css';

const PrototypeSection = ({
  title,
  description,
  embedUrl,
  aspectRatio
}) => (
  <section className="section figma-embed">
    <div className="container">
      <div className="figma-embed-head">
        <div>
          <p className="eyebrow">Prototype</p>
          <h2>{title}</h2>
          {description && <p className="lead">{description}</p>}
        </div>
        <a
          className="btn ghost"
          href={new URL(embedUrl).searchParams.get('url') || embedUrl}
          target="_blank"
          rel="noreferrer"
        >
          Open in Figma <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="figma-embed-card">
        <div
          className="figma-embed-frame"
          style={{ '--figma-aspect': aspectRatio || '16 / 9' }}
        >
          <iframe
            title={title}
            src={embedUrl}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);

export default PrototypeSection;
