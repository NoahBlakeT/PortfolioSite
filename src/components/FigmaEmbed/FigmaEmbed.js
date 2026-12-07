import './FigmaEmbed.css';

const PrototypeSection = ({
  title,
  description,
  embedUrl,
  aspectRatio,
  video,
  poster
}) => (
  <section className="section figma-embed">
    <div className="container">
      <div className="figma-embed-head">
        <div>
          <p className="eyebrow">Prototype</p>
          <h2>{title}</h2>
          {description && <p className="lead" id="prototype-description">{description}</p>}
        </div>
        {embedUrl && (
          <a
            className="btn ghost"
            href={new URL(embedUrl).searchParams.get('url') || embedUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open in Figma <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      <div className="figma-embed-card">
        {video ? (
          <video
            className="prototype-video"
            src={video}
            poster={poster}
            preload="none"
            playsInline
            controls
            aria-label={title}
            aria-describedby={description ? 'prototype-description' : undefined}
          >
            <a href={video}>Open the gameplay video</a>
          </video>
        ) : (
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
        )}
      </div>
    </div>
  </section>
);

export default PrototypeSection;
