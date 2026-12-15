import { useState } from "react";
import { Navbar, Nav, Container, Offcanvas } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import logo from "../logos/CrossFit_logo_black.png";
import FreeTrialButton from "./FreeTrialButton.js";

const links = [
  { to: "/", label: "Home" },
  { to: "/Schedule", label: "Schedule" },
  { to: "/WOD", label: "WOD" },
  { to: "/AboutUs", label: "About Us" },
  { to: "/ContactUs", label: "Contact Us" },
];

function Navigation() {
  const [expanded, setExpanded] = useState(false);
  const close = () => setExpanded(false);

  return (
    <Navbar expand="md" id="nav-bar" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={close} className="d-flex align-items-center">
          <img src={logo} alt="CrossFit XLR8" className="nav-logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="offcanvasNavbar" />
        <Navbar.Offcanvas
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
          placement="end"
          className="offcanvas-nav"
        >
          <Offcanvas.Header closeButton closeVariant="white" />
          <Offcanvas.Body className="align-items-md-center">
            <Nav className="justify-content-end flex-grow-1 align-items-md-center">
              {links.map(({ to, label }) => (
                <Nav.Link key={to} as={NavLink} to={to} end={to === "/"} onClick={close}>
                  {label}
                </Nav.Link>
              ))}
              <div className="ms-md-3 mt-3 mt-md-0">
                <FreeTrialButton buttonText="Free Trial" />
              </div>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default Navigation;
