import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";
import FreeTrial from "./FreeTrial";
import logo1 from "../logos/CrossFit_logo_black.png";
import logo2 from "../logos/CrossFit_forging_logo.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Row className="gy-5">
          <Col xs={12} md={6} lg={3}>
            <span className="logo-chip">
              <img src={logo1} alt="CrossFit logo" style={{ width: "7rem", height: "auto" }} />
            </span>
            <span className="logo-chip">
              <img src={logo2} alt="Forging Elite Fitness logo" style={{ width: "7rem", height: "auto" }} />
            </span>
          </Col>
          <Col xs={6} lg={2}>
            <h5>EXPLORE</h5>
            <div className="d-flex flex-column">
              <Link className="link" to="/">Home</Link>
              <Link className="link" to="/Schedule">Schedule</Link>
              <Link className="link" to="/WOD">WOD</Link>
              <Link className="link" to="/AboutUs">About Us</Link>
              <Link className="link" to="/ContactUs">Contact Us</Link>
            </div>
          </Col>
          <Col xs={6} lg={3}>
            <h5>CONNECT</h5>
            <a
              className="link social-link"
              href="https://www.instagram.com/crossfitxlr8?igsh=MTkyeDljcHk0aDFzcw=="
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} size="xl" />
              <span>Instagram</span>
            </a>
            <a
              className="link social-link"
              href="https://www.facebook.com/share/14n5xZnNSX/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook"
            >
              <FontAwesomeIcon icon={faFacebook} size="xl" />
              <span>Facebook</span>
            </a>
          </Col>
          <Col xs={12} lg={4}>
            <FreeTrial />
          </Col>
        </Row>
        <div className="footer-bottom">
          CrossFit XLR8 | 202 Hwy 35 Gregory, TX USA | Phone: 361-290-6969 | info@crossfitxlr8.com |
          Copyright © 2025 CrossFit XLR8
        </div>
      </div>
    </footer>
  );
}

export default Footer;
