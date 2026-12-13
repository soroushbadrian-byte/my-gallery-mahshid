import { useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import categories from "../Data/ProductWorks.json";
import Lightbox from "../components/Lightbox";
import Reveal from "../components/Reveal";

const imageUrl = (folder, filename) =>
  `${import.meta.env.BASE_URL}${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`;

export default function ProductCommercial() {
  const [activeImage, setActiveImage] = useState(null);

  const activeCategory = activeImage === null ? null : categories[activeImage.categoryIndex];
  const lightboxImages = activeCategory?.images.map((filename, index) => ({
    image: imageUrl(activeCategory.folder, filename),
    alt: `${activeCategory.title} photography, image ${index + 1}`,
    title: activeCategory.title,
    category: "Product & Commercial",
    details: `${index + 1} / ${activeCategory.images.length}`,
  }));

  return (
    <Container className="page">
      <Reveal className="page-head">
        <Link className="back-link" to="/gallery">← Back to Selected Work</Link>
        <p className="eyebrow">03 — Gallery / Product</p>
        <h1 className="section-title">Product &amp; Commercial<span className="dot">.</span></h1>
        <p>Explore product stories across cosmetics, accessories, and food.</p>
      </Reveal>

      {categories.map((category, categoryIndex) => (
        <section className="product-category-section" key={category.id}>
          <Reveal className="product-category-heading">
            <p className="eyebrow">0{categoryIndex + 1} — Selected Series</p>
            <h2 className="section-title">{category.title}</h2>
          </Reveal>

          <div className="product-gallery-grid">
            {category.images.map((filename, imageIndex) => (
              <Reveal key={filename} delay={(imageIndex % 3) * 0.08}>
                <figure
                  className="shot product-shot"
                  onClick={() => setActiveImage({ categoryIndex, imageIndex })}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveImage({ categoryIndex, imageIndex });
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${category.title} image ${imageIndex + 1}`}
                >
                  <img
                    src={imageUrl(category.folder, filename)}
                    alt={`${category.title} photography, image ${imageIndex + 1}`}
                    loading="lazy"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      {activeImage !== null && (
        <Lightbox
          images={lightboxImages}
          index={activeImage.imageIndex}
          onClose={() => setActiveImage(null)}
          onChange={(imageIndex) => setActiveImage({ ...activeImage, imageIndex })}
        />
      )}
    </Container>
  );
}
