import { useState } from "react";
import { Container } from "react-bootstrap";
import works from "../Data/Works.json";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <Container className="page">
      <Reveal className="page-head">
        <p className="eyebrow">03 — Gallery</p>
        <h2 className="section-title">Selected Work<span className="dot">.</span></h2>
        <p>Explore portraits, celebrations, and stories told through the lens.</p>
      </Reveal>

      <div className="masonry">
        {works.map((work, i) => (
          <Reveal key={work.id} delay={(i % 3) * 0.1}>
            <figure
              className="shot"
              onClick={() => setActive(i)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActive(i);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${work.title}`}
            >
              <img src={work.image} alt={work.alt} loading="lazy" />
              <figcaption>
                <div className="shot-info">
                  <span>{work.category}</span>
                  <strong>{work.title}</strong>
                  <small>{work.details}</small>
                </div>
                <b>{String(i + 1).padStart(2, "0")}</b>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {active !== null && (
        <Lightbox
          images={works}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
        />
      )}
    </Container>
  );
}