import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import works from "../Data/Works.json";
import services from "../Data/Services.json";
import Reveal from "../components/Reveal";
import { fa } from "../utils/fa";

export default function Home() {
  const items = [...services.map((s) => s.title), "نور", "لحظه", "قاب"];

  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <Container className="hero-inner">
          <p className="eyebrow">عکاسی حرفه‌ای</p>
          <h1>
            لحظه‌ها را <br />
            <span className="outline">ماندگار</span> می‌کنم<span className="dot">.</span>
          </h1>
          <p className="lead">
            عکاسی پرتره، عروسی و محصول با نگاهی هنری و ثبت احساس واقعی هر لحظه.
          </p>
          <div className="hero-actions">
            <Link to="/gallery" className="btn-accent">مشاهده نمونه کارها</Link>
            <Link to="/services" className="btn-ghost">خدمات و قیمت‌ها</Link>
          </div>

          <div className="hero-stats">
            <div><strong>{(8)}+</strong><span>سال تجربه</span></div>
            <div><strong>{(350)}+</strong><span>پروژه موفق</span></div>
            <div><strong>{(120)}+</strong><span>مشتری راضی</span></div>
          </div>
        </Container>
      </section>

    

      <section className="section">
        <Container>
          <Reveal>
            <p className="eyebrow">{fa(1)} — منتخب</p>
            <h2 className="section-title">آخرین کارها</h2>
          </Reveal>

          <div className="featured-grid mt-5">
            {works.slice(0, 3).map((src, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <figure className="shot h-100">
                  <img src={src} alt="" loading="lazy" />
                  <figcaption><span>نمونه کار</span><b>{fa(i + 1)}</b></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-5">
            <Link to="/gallery" className="btn-ghost">همه نمونه کارها ←</Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}