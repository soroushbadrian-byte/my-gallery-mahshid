import { useState } from "react";
import { Container } from "react-bootstrap";
import works from "../Data/Works.json";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import { fa } from "../utils/fa";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <Container className="page">
      <Reveal className="page-head">
        <p className="eyebrow">{fa(3)} — گالری</p>
        <h2 className="section-title">نمونه کارها<span className="dot">.</span></h2>
        <p>برای دیدن عکس در اندازه کامل، روی آن کلیک کنید.</p>
      </Reveal>

      <div className="masonry">
        {works.map((src, i) => (
          <Reveal key={i} delay={(i % 3) * 0.1}>
            <figure className="shot" onClick={() => setActive(i)}>
              <img src={src} alt="" loading="lazy" />
              <figcaption><span>مشاهده</span><b>{fa(i + 1)}</b></figcaption>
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