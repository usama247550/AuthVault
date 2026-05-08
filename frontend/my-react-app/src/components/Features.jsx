const Features = () => {
  return (
    <>
      <section className="features py-5">
        <div className="container text-center">
          <h2 className="fw-bold">
            Why <span className="text-primary">AuthVault?</span>
          </h2>
          <p className="text-muted mb-5">
            Powerful features to keep your application secure and scalable.
          </p>
          <div className="row g-4">
            <div className="col-md-6 col-lg-2-4">
              <div className="feature-card">
                <i className="bi bi-shield-check icon blue" />
                <h6>Secure JWT Auth</h6>
                <p>Industry standard JWT authentication</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4">
              <div className="feature-card">
                <i className="bi bi-arrow-repeat icon green" />
                <h6>Refresh Token</h6>
                <p>Seamless session management</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4">
              <div className="feature-card">
                <i className="bi bi-people icon purple" />
                <h6>Role-based Access</h6>
                <p>Admin &amp; user control with role-based </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4">
              <div className="feature-card">
                <i className="bi bi-cookie icon orange" />
                <h6>HTTP-only Cookies</h6>
                <p>Protect against XSS attacks</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4">
              <div className="feature-card">
                <i className="bi bi-cloud-upload icon sky" />
                <h6>Cloudinary Upload</h6>
                <p>Secure image upload system</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
