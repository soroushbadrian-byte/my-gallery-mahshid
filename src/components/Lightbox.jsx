import { useEffect } from "react";

export default function Lightbox({ images, index, onClose, onChange }) {
  const next = () => onChange((index + 1) % images.length);
  const prev = () => onChange((index - 1 + images.length) % images.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lb-btn lb-close" onClick={onClose} aria-label="Close image viewer">✕</button>
      <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous image">‹</button>
      <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next image">›</button>
      <img
        src={images[index].image.replace("600/400", "1400/900")}
        alt={images[index].alt}
        onClick={(e) => e.stopPropagation()}
      />
      <div className="lb-caption">
        <strong>{images[index].title}</strong>
        <span>{images[index].category} · {images[index].details}</span>
        <span className="lb-count">{String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
      </div>
    </div>
  );
}