import { useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import albumCollection from "../Data/Album.json";
import Lightbox from "../components/Lightbox";
import Reveal from "../components/Reveal";
import { publicImageUrl } from "../utils/productImages";

export default function Album() {
  const [activeImage, setActiveImage] = useState(null);
  const lightboxImages = albumCollection.images.map((filename, index) => ({
    image: publicImageUrl(albumCollection.folder, filename),
    alt: `Album photography, image ${index + 1}`,
    title: albumCollection.title,
    category: "Album",
    details: `${index + 1} / ${albumCollection.images.length}`,
  }));

  return (
    <Container className="page">
      <Reveal className="page-head">
        <Link className="back-link" to="/gallery">← Back to Selected Work</Link>
        <p className="eyebrow">03 — Gallery / Album</p>
        <h1 className="section-title">Album<span className="dot">.</span></h1>
      </Reveal>

      <div className="portrait-gallery-grid">
        {albumCollection.images.map((filename, imageIndex) => (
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
              aria-label={`View Album image ${imageIndex + 1}`}
            >
              <img
                src={publicImageUrl(albumCollection.folder, filename)}
                alt={`Album photography, image ${imageIndex + 1}`}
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
