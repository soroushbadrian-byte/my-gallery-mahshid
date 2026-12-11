import { Container } from "react-bootstrap";
import services from "../Data/Services.json";
import Reveal from "../components/Reveal";

export default function Services() {
  const goToFooter = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <Container className="page">
      <Reveal className="page-head">
        <p className="eyebrow">04 — Services</p>
        <h2 className="section-title">Services &amp; Pricing<span className="dot">.</span></h2>
        <p>Choose a session and get in touch to start planning your shoot.</p>
      </Reveal>

      <div className="service-list">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <div className="service-row">
              <span className="s-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="s-info">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              <span className="s-price">{s.price}</span>
              <button className="btn-accent" onClick={goToFooter}>Enquire</button>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="note">* Prices are estimates and may vary depending on the project.</p>
    </Container>
  );
}