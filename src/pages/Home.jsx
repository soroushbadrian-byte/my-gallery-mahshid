import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import works from "../Data/Works.json";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div
          className="hero-bg"
          style={{ "--hero-image": `url("${import.meta.env.BASE_URL}IMG_5477.jpeg")` }}
        />
        <Container className="hero-inner">
          <p className="eyebrow">Professional Photography</p>
          <h1>
            Every frame
            tells a <span className="dot">story.</span>
          </h1>
          <div className="hero-services">
            <div className="hero-service">
              <h3>Photography Services:</h3>
              <p className="lead">
                Portrait
                <br />
                Commercial
                <br />
                Product
                <br />
                Wedding / Engagement
                <br />
                Event
                <br />
                Album design
              </p>
            </div>
            <div className="hero-service">
              <h3>Videography Services:</h3>
              <p className="lead">
                Commercial
                <br />
                Event
                <br />
                Social Media Content Creation
              </p>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/gallery" className="btn-accent">Explore the Gallery</Link>
            <Link to="/services" className="btn-ghost">Services &amp; Pricing</Link>
          </div>

          <div className="hero-stats">
            <div><strong>8+</strong><span>Years of experience</span></div>
            <div><strong>350+</strong><span>Projects completed</span></div>
            <div><strong>120+</strong><span>Happy clients</span></div>
          </div>
        </Container>
      </section>



      <section className="section">
        <Container>
          <Reveal>
            <p className="eyebrow">01 — Featured</p>
            <h2 className="section-title">Selected Work</h2>
          </Reveal>

          <div className="featured-grid mt-5">
            {works.slice(0, 3).map((work, i) => (
              <Reveal key={work.id} delay={i * 0.12}>
                <figure className="shot h-100">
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

          <Reveal className="text-center mt-5">
            <Link to="/gallery" className="btn-ghost">View all work →</Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}