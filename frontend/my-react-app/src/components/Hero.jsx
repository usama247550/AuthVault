import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center">
          {/* Left  */}
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="hero-title">
              Secure Authentication <br />
              System for <span className="text-primary">Modern Apps</span>
            </h1>
            <p className="hero-desc">
              JWT-based authentication with refresh tokens, role-based access
              &amp; security best practices.
            </p>
            <div className="mt-4">
              <Link to="/login" className="btn btn-primary me-3 px-4 py-2">
                <i className="bi bi-person" /> Login
              </Link>
              <Link to="/register" className="btn btn-outline-light px-4 py-2">
                <i className="bi bi-person-plus" /> Get Started
              </Link>
            </div>
          </div>
          {/* Right */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <img
              src="images/hero-images/auth.png"
              className="img-fluid hero-img"
              alt="security"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
