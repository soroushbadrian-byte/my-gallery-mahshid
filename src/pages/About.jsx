import { Container, Row, Col } from "react-bootstrap";
import works from "../Data/Works.json";
import Reveal from "../components/Reveal";
import { fa } from "../utils/fa";

const gear = ["Canon R5", "Sony A7 IV", "لنز ۸۵mm", "لنز ۳۵mm", "نورپردازی استودیویی", "لایت‌روم"];

export default function About() {
  return (
    <Container className="page">
      <Row className="align-items-center g-5">
        <Col xs={12} lg={5}>
          <Reveal>
            <div className="about-photo">
              <img src="https://picsum.photos/id/64/700/860" alt="عکاس" />
            </div>
          </Reveal>
        </Col>

        <Col xs={12} lg={7}>
          <Reveal delay={0.1}>
            <p className="eyebrow">{fa(2)} — درباره من</p>
            <h2 className="section-title">پشت دوربین<span className="dot">.</span></h2>
            <p>
              سلام، من ... هستم و بیش از ... سال است که عکاسی می‌کنم.
              علاقه من ثبت لحظه‌های واقعی و احساسی است.
            </p>
            <p className="text-muted">
              سبک کاری، تحصیلات یا دوره‌های گذرانده‌شده را اینجا بنویسید.
            </p>

            <div className="about-stats">
              <div><strong>{(8)}+</strong><span>سال تجربه</span></div>
              <div><strong>{(350)}+</strong><span>پروژه</span></div>
              <div><strong>{(12)}</strong><span>جایزه و نمایشگاه</span></div>
            </div>

            <div className="tags">
              {gear.map((g) => <span key={g}>{g}</span>)}
            </div>
          </Reveal>
        </Col>
      </Row>

      <div className="mt-5 pt-5">
        <Reveal>
          <p className="eyebrow">نمونه کارها</p>
        </Reveal>
        <Row className="g-3 mt-1">
          {works.slice(0, 4).map((src, i) => (
            <Col xs={6} md={3} key={i}>
              <Reveal delay={i * 0.08}>
                <figure className="shot" style={{ aspectRatio: "1 / 1" }}>
                  <img src={src} alt="" loading="lazy" />
                </figure>
              </Reveal>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
}