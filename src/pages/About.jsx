import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import categories from "../Data/ProductWorks.json";
import Reveal from "../components/Reveal";
import { productImageUrl } from "../utils/productImages";

export default function About() {
  return (
    <Container className="page">
      <Row className="align-items-center g-5">
        <Col xs={12} lg={5}>
          <Reveal>
            <div className="about-photo">
              <img src={`${import.meta.env.BASE_URL}mahsid.webp`} alt="Photographer at work" />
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

          </Reveal>
        </Col>
      </Row>

      <div className="mt-5 pt-5">
        <Reveal>
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title">A Few Recent Projects<span className="dot">.</span></h2>
        </Reveal>
        <Row className="g-3 mt-1">
          {categories.map((category, i) => (
            <Col xs={12} sm={6} lg={4} key={category.id}>
              <Reveal delay={i * 0.08}>
                <Link
                  className="about-work-link"
                  to="/gallery/product-commercial"
                  aria-label={`View ${category.title} photography`}
                >
                  <figure className="shot about-work-shot">
                    <img
                      src={productImageUrl(category.folder, category.images[0])}
                      alt={`${category.title} photography sample`}
                      loading="lazy"
                    />
                    <figcaption>
                      <div className="shot-info">
                        <span>Product &amp; Commercial</span>
                        <strong>{category.title}</strong>
                      </div>
                    </figcaption>
                  </figure>
                </Link>
              </Reveal>
            </Col>
          ))}
        </Row>
        <Reveal className="text-center mt-4">
          <Link to="/gallery" className="btn-ghost">Explore all work →</Link>
        </Reveal>
      </div>
    </Container>
  );
}