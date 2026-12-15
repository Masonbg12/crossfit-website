import { Container, Row, Col } from "react-bootstrap";
import FreeTrial from "../../components/FreeTrial";

function ContactUs() {
  return (
    <>
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Questions? Call, text, email, or stop by — we'd love to meet you.</p>
      </div>
      <section className="section section-lighter">
        <Container className="p-0">
          <Row className="g-4 align-items-stretch">
            <Col xs={12} md={6}>
              <div className="contact-card">
                <h2 className="poppins-900-sub mb-4" style={{ fontSize: "1.8rem" }}>
                  Contact Information
                </h2>
                <div className="contact-info">
                  <strong>Phone</strong>
                  <a href="tel:3612906969">361-290-6969</a>
                  <div style={{ fontSize: "0.95rem", color: "var(--muted)" }}>
                    *Leave a message or send a text*
                  </div>
                  <strong>Email</strong>
                  <a href="mailto:info@crossfitxlr8.com">info@crossfitxlr8.com</a>
                  <strong>Address</strong>
                  <span>202 Hwy 35, Gregory, TX, USA</span>
                </div>
              </div>
            </Col>
            <Col xs={12} md={6} className="d-flex flex-column">
              <img
                src="/media/coaches/brian-bike.webp"
                alt="Coach Brian on bike"
                className="contact-photo"
              />
              <div className="cta-panel">
                <FreeTrial />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default ContactUs;
