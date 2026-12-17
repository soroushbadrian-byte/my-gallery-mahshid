import { Container, Row, Col } from "react-bootstrap";
import { FaPhone } from "react-icons/fa";
import { contactPhone, socialLinks } from "../Data/contact";

export default function Footer() {
  return (
    <footer id="contact">
      <Container>
        <h2 className="footer-cta">
          Let’s create something <span className="outline">memorable</span><span className="dot" style={{ color: "var(--accent)" }}>.</span>
        </h2>

        <Row className="footer-grid g-5">
          <Col xs={12} md={5}>
            <h6>Bookings &amp; enquiries</h6>
            <p>
              <FaPhone className="me-2" style={{ color: "var(--accent)" }} />
              <a href={contactPhone.href} className="phone-link">{contactPhone.label}</a>
            </p>
          </Col>
          <Col xs={12} md={7}>
            <h6>Follow along</h6>
            <div className="socials">
              {socialLinks.map(({ name, href, Icon }) => (
                <a className="social" href={href} target="_blank" rel="noreferrer" aria-label={name} key={name}>
                  <Icon />
                </a>
              ))}
            </div>
          </Col>
        </Row>

        <div className="footer-bottom">
          <span>© 2026 All rights reserved.</span>
          <span>Made with ♥</span>
        </div>
      </Container>
    </footer>
  );
}