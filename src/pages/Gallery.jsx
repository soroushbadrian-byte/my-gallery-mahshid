import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import albumCollection from "../Data/Album.json";
import Reveal from "../components/Reveal";
import portraitCollection from "../Data/PortraitFashion.json";
import { publicImageUrl } from "../utils/productImages";

export default function Gallery() {
  return (
    <Container className="page">
      <Reveal className="page-head">
        <p className="eyebrow">03 — Gallery</p>
        <h2 className="section-title">Selected Work<span className="dot">.</span></h2>
      </Reveal>

      <div className="work-category-grid">
        <Reveal>
          <Link className="work-category-card" to="/gallery/product-commercial">
            <img
              src={`${import.meta.env.BASE_URL}cosmetics%DB%B1/DSC_7016.webp`}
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
    </Container>
  );
}