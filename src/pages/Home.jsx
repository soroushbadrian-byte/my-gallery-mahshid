import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import albumCollection from "../Data/Album.json";
import categories from "../Data/ProductWorks.json";
import portraitCollection from "../Data/PortraitFashion.json";
import Reveal from "../components/Reveal";
import { productImageUrl, publicImageUrl } from "../utils/productImages";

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

        </Container>
      </section>



      <section className="section">
        <Container>
          <Reveal>
            <p className="eyebrow">01 — Featured</p>
            <h2 className="section-title">Selected Work</h2>
          </Reveal>

          <div className="work-category-grid mt-5">
            <Reveal>
              <Link className="work-category-card" to="/gallery/product-commercial">
                <img
                  src={productImageUrl(categories[0].folder, categories[0].images[0])}
                  alt="Cosmetics product photography"
                  loading="lazy"
                />
                <span className="work-category-overlay">
                  <span className="eyebrow">01 — Product Photography</span>
                  <strong>Product &amp; Commercial</strong>
                  <span>Cosmetics · Fashion &amp; Accessories · Food &amp; Beverage</span>
                </span>
              </Link>
            </Reveal>

            <Reveal delay={0.12}>
              <Link className="work-category-card" to="/gallery/portrait-fashion">
                <img
                  src={publicImageUrl(portraitCollection.folder, portraitCollection.images[0])}
                  alt="Portrait photography by Mahshid Studio"
                  loading="lazy"
                />
                <span className="work-category-overlay">
                  <span className="eyebrow">02 — Portrait Photography</span>
                  <strong>Portrait &amp; Fashion</strong>
                  <span>Portraits and fashion stories</span>
                </span>
              </Link>
            </Reveal>

            <Reveal delay={0.24}>
              <Link className="work-category-card" to="/gallery/album">
                <img
                  src={publicImageUrl(albumCollection.folder, albumCollection.cover)}
                  alt="Album design and photography by Mahshid Studio"
                  loading="lazy"
                />
                <span className="work-category-overlay">
                  <span className="eyebrow">03 — Album Photography</span>
                  <strong>Album</strong>
                  <span>Album design · Formalite photography</span>
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal className="text-center mt-5">
            <Link to="/gallery" className="btn-ghost">View all work →</Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}