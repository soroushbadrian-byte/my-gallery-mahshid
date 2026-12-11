import { Container, Row, Col } from "react-bootstrap";
import works from "../Data/Works.json";
import Reveal from "../components/Reveal";

const gear = ["Canon R5", "Sony A7 IV", "85mm Lens", "35mm Lens", "Studio Lighting", "Lightroom"];

export default function About() {
  return (
    <Container className="page">
      <Row className="align-items-center g-5">
        <Col xs={12} lg={5}>
          <Reveal>
            <div className="about-photo">
              <img src="https://picsum.photos/id/64/700/860" alt="Photographer at work" />
            </div>
          </Reveal>
        </Col>

        <Col xs={12} lg={7}>
          <Reveal delay={0.1}>
            <p className="eyebrow">02 — About</p>
            <h2 className="section-title">Behind the Lens<span className="dot">.</span></h2>
            <p>
              I’m a photographer with over 8 years of experience, drawn to honest stories and the feeling behind each moment.
            </p>
            <p className="text-muted">
              From portraits to celebrations, my approach is relaxed, thoughtful, and focused on what makes each story unique.
            </p>

            <div className="about-stats">
              <div><strong>8+</strong><span>Years of experience</span></div>
              <div><strong>350+</strong><span>Projects</span></div>
              <div><strong>12</strong><span>Awards &amp; exhibitions</span></div>
            </div>

            <div className="tags">
              {gear.map((g) => <span key={g}>{g}</span>)}
            </div>
          </Reveal>
        </Col>
      </Row>

      <div className="mt-5 pt-5">
        <Reveal>
          <p className="eyebrow">Selected work</p>
        </Reveal>
        <Row className="g-3 mt-1">
          {works.slice(0, 4).map((work, i) => (
            <Col xs={6} md={3} key={work.id}>
              <Reveal delay={i * 0.08}>
                <figure className="shot" style={{ aspectRatio: "1 / 1" }}>
                  <img src={work.image} alt={work.alt} loading="lazy" />
                </figure>
              </Reveal>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
}