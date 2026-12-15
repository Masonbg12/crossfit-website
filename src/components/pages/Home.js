import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDumbbell } from "@fortawesome/free-solid-svg-icons";
import Programs from "../Programs.js";
import OurGym from "../OurGym.js";
import FreeTrialButton from "../FreeTrialButton.js";

function Home() {
  // Short branded loading screen
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="page-loader">
        <div className="dumbbell-loader">
          <FontAwesomeIcon icon={faDumbbell} style={{ fontSize: "3rem", color: "var(--bg-dark)" }} />
        </div>
        <p className="mt-3 fw-bold text-uppercase" style={{ letterSpacing: "0.2em" }}>Loading</p>
      </div>
    );
  }

  return (
    <>
      <header className="hero-section">
        <img
          className="hero-img"
          src="/media/group-photo.webp"
          alt="Smiling CrossFit XLR8 members"
          fetchPriority="high"
        />
        <div className="hero-text-overlay">
          <span className="eyebrow" style={{ color: "#fff" }}>Gregory, TX</span>
          <h1>Welcome to CrossFit XLR8</h1>
          <p>
            Achieve your fitness goals with our expert coaching, supportive
            community, and proven CrossFit programs.
          </p>
          <div className="hero-actions">
            <FreeTrialButton buttonText="Free Trial" variant="primary" />
            <Link to="/AboutUs" className="btn btn-outline-light-custom">
              Learn More
            </Link>
          </div>
        </div>
      </header>

      <Programs />
      <OurGym />

      <section className="section section-lighter">
        <div className="section-inner text-center">
          <h2 className="poppins-900-main">Ready to get started?</h2>
          <div className="section-title-bar" />
          <p className="my-4 mx-auto" style={{ maxWidth: "36rem", color: "var(--muted)", fontSize: "1.1rem" }}>
            Free trials can be done during any CrossFit class, except Saturdays.
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <FreeTrialButton buttonText="Book a Free Trial" />
            <Link to="/Schedule" className="btn btn-outline-dark" style={{ borderWidth: 2 }}>
              View Schedule
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
