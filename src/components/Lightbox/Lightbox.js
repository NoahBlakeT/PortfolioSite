import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Lightbox.css';

const zoomLevels = [1, 1.25, 1.5, 2, 3, 4, 6, 8];
const maxZoom = zoomLevels[zoomLevels.length - 1];

const Lightbox = ({ item, trigger, onClose }) => {
  const dialogRef = useRef(null);
  const viewportRef = useRef(null);
  const imageRef = useRef(null);
  const zoomAnchorRef = useRef(null);
  const dragRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [imageSize, setImageSize] = useState(null);
  const isZoomed = zoom > 1;
  const nextZoom = zoomLevels.find((level) => level > zoom + 0.001) ?? maxZoom;
  const previousZoom = zoomLevels.reduce((previous, level) => level < zoom - 0.001 ? level : previous, 1);
  const canZoom = Boolean(item.allowZoom && item.src);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    dialog.focus({ preventScroll: true });

    return () => {
      dialog.close();
      if (trigger?.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [trigger]);

  const zoomTo = useCallback((level, point) => {
    const scale = Math.max(1, Math.min(maxZoom, level));
    if (!imageSize || scale === zoom) {
      return;
    }

    const viewport = viewportRef.current.getBoundingClientRect();
    const image = imageRef.current.getBoundingClientRect();
    const x = point?.clientX ?? viewport.left + viewport.width / 2;
    const y = point?.clientY ?? viewport.top + viewport.height / 2;

    zoomAnchorRef.current = {
      imageX: (x - image.left) / image.width,
      imageY: (y - image.top) / image.height,
      viewportX: x - viewport.left,
      viewportY: y - viewport.top
    };
    setZoom(scale);
  }, [imageSize, zoom]);

  useLayoutEffect(() => {
    const anchor = zoomAnchorRef.current;
    if (!anchor) {
      return;
    }

    const viewport = viewportRef.current;
    if (zoom === 1) {
      viewport.scrollTo(0, 0);
    } else {
      const bounds = viewport.getBoundingClientRect();
      const image = imageRef.current.getBoundingClientRect();
      // Keep the same point of the image under the cursor or viewport centre.
      viewport.scrollLeft += image.left + image.width * anchor.imageX - bounds.left - anchor.viewportX;
      viewport.scrollTop += image.top + image.height * anchor.imageY - bounds.top - anchor.viewportY;
    }
    zoomAnchorRef.current = null;
  }, [zoom]);

  useEffect(() => {
    if (!canZoom || !imageSize) {
      return;
    }

    const viewport = viewportRef.current;
    const onWheel = (event) => {
      if (event.ctrlKey && event.deltaY && event.target === imageRef.current) {
        event.preventDefault();
        const distance = event.deltaY * (event.deltaMode === 1 ? 16 : 1);
        zoomTo(zoom * Math.exp(-distance * 0.003), event);
      }
    };

    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [canZoom, imageSize, zoom, zoomTo]);

  const startDrag = (event) => {
    if (!isZoomed || event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const viewport = viewportRef.current;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: viewport.scrollLeft,
      top: viewport.scrollTop
    };
  };

  const moveDrag = (event) => {
    const drag = dragRef.current;
    if (drag?.pointerId === event.pointerId) {
      viewportRef.current.scrollTo(
        drag.left + drag.x - event.clientX,
        drag.top + drag.y - event.clientY
      );
    }
  };

  const dismissOnBackdrop = ({ target, currentTarget }) => {
    if (
      target === currentTarget ||
      (!isZoomed && target.closest('.lightbox-viewport') && !target.matches('img'))
    ) {
      onClose();
    }
  };

  return (
    <dialog
      className="lightbox"
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={dismissOnBackdrop}
    >
      <button
        className="lightbox-close"
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
      >
        <span className="lightbox-close-icon" aria-hidden="true" />
      </button>

      <div
        id="lightbox-viewport"
        className={`lightbox-viewport${isZoomed ? ' is-zoomed' : ''}`}
        ref={viewportRef}
        tabIndex={isZoomed ? 0 : undefined}
        role={isZoomed ? 'region' : undefined}
        aria-label={isZoomed ? 'Zoomed image' : undefined}
      >
        {item.src && (
          <div className="lightbox-stage">
            <img
              ref={imageRef}
              src={item.src}
              alt={item.alt || item.title}
              draggable={false}
              onLoad={({ currentTarget }) => setImageSize({
                width: currentTarget.naturalWidth,
                height: currentTarget.naturalHeight
              })}
              onDoubleClick={canZoom ? (event) => zoomTo(isZoomed ? 1 : 2, event) : undefined}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onLostPointerCapture={() => { dragRef.current = null; }}
              style={isZoomed ? {
                '--image-width': `${imageSize.width}px`,
                '--image-ratio': imageSize.width / imageSize.height,
                '--image-zoom': zoom
              } : undefined}
            />
          </div>
        )}
      </div>

      <div className="lightbox-caption">
        <div>
          <h2 id="lightbox-title">{item.title}</h2>
          {item.summary && <p>{item.summary}</p>}
        </div>
        {canZoom && (
          <div className="lightbox-zoom-controls" role="group" aria-label="Image zoom">
            <button
              className="lightbox-tool"
              type="button"
              onClick={() => zoomTo(previousZoom)}
              aria-controls="lightbox-viewport"
              aria-disabled={!isZoomed}
              aria-label="Zoom out"
            >
              <span aria-hidden="true">−</span>
            </button>
            <button
              className="lightbox-tool lightbox-fit"
              type="button"
              onClick={() => zoomTo(1)}
              aria-controls="lightbox-viewport"
              aria-disabled={!isZoomed}
              aria-label="Fit image to screen"
            >
              Fit
            </button>
            <button
              className="lightbox-tool"
              type="button"
              onClick={() => zoomTo(nextZoom)}
              aria-controls="lightbox-viewport"
              aria-disabled={!imageSize || zoom === maxZoom}
              aria-label="Zoom in"
            >
              <span aria-hidden="true">+</span>
            </button>
            <span className="sr-only" role="status">{isZoomed ? `Zoom ${Math.round(zoom * 100)}% of fit` : 'Fit to screen'}</span>
          </div>
        )}
      </div>
    </dialog>
  );
};

export default Lightbox;
