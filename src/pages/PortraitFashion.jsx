import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

export default function PortraitFashion() {
  return (
    <Container className="page">
      <Reveal className="page-head">
        <Link className="back-link" to="/gallery">← Back to Selected Work</Link>
        <p className="eyebrow">03 — Gallery / Portrait</p>
        <h1 className="section-title">Portrait &amp; Fashion<span className="dot">.</span></h1>
        <p>Portraits and fashion stories, captured with care.</p>
      </Reveal>

      <Reveal>
        <div className="portrait-coming-soon">
          <img
            src={`${import.meta.env.BASE_URL}IMG_5477.jpeg`}
            alt="Portrait photography by Mahshid Studio"
          />
          <div className="portrait-coming-soon-overlay">
            <p className="eyebrow">New stories coming soon</p>
            <h2>Portrait &amp; Fashion</h2>
            <p>New photographs will be added to this collection soon.</p>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
