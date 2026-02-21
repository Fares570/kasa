import { useState } from "react";

function Carousel({ pictures = [] }) {
  const [index, setIndex] = useState(0);
  const total = pictures.length;

  if (!total) return null;

  const next = () => setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  const prev = () => setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));

  return (
    <div className="gallery">
      <img className="gallery__img" src={pictures[index]} alt={`Visuel ${index + 1}`} />

      {total > 1 && (
        <>
          <button className="gallery__btn gallery__btn--left" onClick={prev} aria-label="Image précédente">
            ‹
          </button>
          <button className="gallery__btn gallery__btn--right" onClick={next} aria-label="Image suivante">
            ›
          </button>
          <div className="gallery__count">
            {index + 1}/{total}
          </div>
        </>
      )}
    </div>
  );
}

export default Carousel;