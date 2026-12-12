import './WorkDetail.css';

const WorkMedia = ({ item, onOpen, loading = 'lazy' }) => {
  if (item.video) {
    return (
      <figure className="work-media">
        <video
          src={item.video}
          poster={item.poster}
          preload="none"
          playsInline
          controls
          aria-label={item.title}
          aria-describedby="gameplay-caption"
        >
          <a href={item.video}>Open the gameplay video</a>
        </video>
        <figcaption className="work-media-caption">
          <span className="work-media-title">{item.title}</span>
          <span className="work-media-subtle" id="gameplay-caption">{item.summary}</span>
        </figcaption>
      </figure>
    );
  }
  if (item.images) {
    return (
      <div className="work-media-pair">
        {item.images.map((image) => <WorkMedia item={image} onOpen={onOpen} loading={loading} key={image.id} />)}
      </div>
    );
  }
  return (
    <button
      type="button"
      className="work-media"
      onClick={(event) => onOpen(item, event.currentTarget)}
      data-scroll-reveal=""
      aria-haspopup="dialog"
      aria-label={`Expand ${item.title}`}
      aria-describedby={item.summary ? `${item.id}-caption` : undefined}
    >
      <span className="work-media-image" aria-hidden="true">
        <img src={item.previewSrc || item.src} alt="" loading={loading} decoding="async" />
        <span className="work-media-action" />
      </span>
      <span className="work-media-caption">
        <span className="work-media-title">{item.title}</span>
        {item.summary && <span className="work-media-subtle" id={`${item.id}-caption`}>{item.summary}</span>}
      </span>
    </button>
  );
};

export const WorkProjectHeading = ({ project }) => (
  <div className="work-detail-title">
    <img className="work-logo" src={project.logoSrc} alt="" width="50" height="50" />
    <div className="project-title-line">
      <h2 id={`${project.id}-title`}>{project.label}</h2>
      <p className="project-client-credit">{project.relationship}</p>
    </div>
  </div>
);

const WorkDetail = ({
  id,
  project,
  introduction,
  metaItems,
  story,
  outcome,
  feature,
  award,
  onOpenLightbox
}) => {
  return (
    <section
      className="work-detail"
      data-client={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="section glass-section work-detail-intro">
        <div className="container work-detail-header">
          <div className="work-introduction">
            <WorkProjectHeading project={project} />
            <p className="lead">{introduction}</p>
            {award && <p className="work-award">{award}</p>}
          </div>
          <div className="work-feature">
            <WorkMedia item={feature} onOpen={onOpenLightbox} loading="eager" />
          </div>
          <dl className="work-meta">
            {metaItems.map((item) => (
              <div key={item.label}>
                <dt className="meta-label">{item.label}</dt>
                <dd className="meta-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container section work-detail-body">
        {story.map(({ heading, body, media }) => (
          <div className="work-story" key={heading}>
            <div>
              <h3>{heading}</h3>
              <p>{body}</p>
            </div>
            {media && (
              <div className="work-media-grid">
                {media.map((item) => <WorkMedia item={item} onOpen={onOpenLightbox} key={item.id} />)}
              </div>
            )}
          </div>
        ))}
        <div className="work-outcome">
          <div>
            <p className="eyebrow">Outcome</p>
            <h3>{outcome.heading}</h3>
          </div>
          <p>{outcome.body}</p>
        </div>
      </div>
    </section>
  );
};

export default WorkDetail;
