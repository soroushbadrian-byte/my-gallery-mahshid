import { Container } from "react-bootstrap";
import services from "../Data/Services.json";
import Reveal from "../components/Reveal";
import { fa } from "../utils/fa";

export default function Services() {
  const goToFooter = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <Container className="page">
      <Reveal className="page-head">
        <p className="eyebrow">{fa(4)} — خدمات</p>
        <h2 className="section-title">خدمات و قیمت‌ها<span className="dot">.</span></h2>
        <p>برای ثبت سفارش روی «رزرو» بزنید تا به اطلاعات تماس هدایت شوید.</p>
      </Reveal>

      <div className="service-list">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <div className="service-row">
              <span className="s-num">{fa(i + 1)}</span>
              <div className="s-info">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              <span className="s-price">{s.price}</span>
              <button className="btn-accent" onClick={goToFooter}>رزرو</button>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="note">* قیمت‌ها تقریبی هستند و بسته به پروژه تغییر می‌کنند.</p>
    </Container>
  );
}