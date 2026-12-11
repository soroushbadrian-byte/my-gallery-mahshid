import { Container, Row, Col } from "react-bootstrap";
import { FaInstagram, FaWhatsapp, FaTelegram, FaPhone } from "react-icons/fa";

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
              <a href="tel:+989120000000" className="phone-link">+98 912 000 0000</a>
            </p>
          </Col>
          <Col xs={12} md={7}>
            <h6>Follow along</h6>
            <div className="socials">
              <a className="social" href="https://instagram.com/your_id" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a className="social" href="https://wa.me/989120000000" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
              <a className="social" href="https://t.me/your_id" target="_blank" rel="noreferrer" aria-label="Telegram"><FaTelegram /></a>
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