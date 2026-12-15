import { useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import portraitCollection from "../Data/PortraitFashion.json";
import Lightbox from "../components/Lightbox";
import Reveal from "../components/Reveal";
import { publicImageUrl } from "../utils/productImages";

export default function PortraitFashion() {
  const [activeImage, setActiveImage] = useState(null);
  const lightboxImages = portraitCollection.images.map((filename, index) => ({
    image: publicImageUrl(portraitCollection.folder, filename),
    alt: `Portrait & Fashion photography, image ${index + 1}`,
    title: portraitCollection.title,
    category: "Portrait & Fashion",
    details: `${index + 1} / ${portraitCollection.images.length}`,
  }));

  return (
    <Container className="page">
      <Reveal className="page-head">
        <Link className="back-link" to="/gallery">← Back to Selected Work</Link>
        <p className="eyebrow">03 — Gallery / Portrait</p>
        <h1 className="section-title">Portrait &amp; Fashion<span className="dot">.</span></h1>
      </Reveal>

      <div className="portrait-gallery-grid">
        {portraitCollection.images.map((filename, imageIndex) => (
          <Reveal key={filename} delay={(imageIndex % 3) * 0.08}>
            <figure
              className="shot portrait-shot"
              onClick={() => setActiveImage(imageIndex)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveImage(imageIndex);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View Portrait & Fashion image ${imageIndex + 1}`}
            >
              <img
                src={publicImageUrl(portraitCollection.folder, filename)}
                alt={`Portrait & Fashion photography, image ${imageIndex + 1}`}
                loading="lazy"
              />
            </figure>
          </Reveal>
        ))}
      </div>

      {activeImage !== null && (
        <Lightbox
          images={lightboxImages}
          index={activeImage}
          onClose={() => setActiveImage(null)}
          onChange={setActiveImage}
        />
      )}
    </Container>
  );
}