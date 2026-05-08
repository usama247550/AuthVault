import { Link } from "react-router-dom";
import "../style/login.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearSuccess, forgotPassword } from "../features/authSlice";
import { useEffect } from "react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const { success, loading } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    const myForm = new FormData();
    myForm.set("email", email);
    dispatch(forgotPassword(myForm));
  };

  useEffect(() => {
    if (success) {
      window.alert("Check your email for reset password");
      setEmail("");
      dispatch(clearSuccess());
    }
  }, [success, dispatch]);

  return (
    <>
      <Navbar />
      <div className="container-fluid signup-wrapper">
        <div className="row g-0 d-flex justify-content-center">
          <div className="col-lg-8 d-flex align-items-center justify-content-center right-panel">
            <div className="form-box">
              <div className="d-flex  justify-content-between justify-content-lg-end align-items-center mb-4">
                <Link className="navbar-brand fw-bold d-lg-none " to="/">
                  🔐 Auth
                  <span className="text-primary">Vault</span>
                </Link>
              </div>
              <h2 className="fw-bold">Forgot Password</h2>
              <p className="text-muted mb-4">
                Enter your email and we’ll send you a password reset link
              </p>
              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control"
                    placeholder="Enter your email address"
                  />
                </div>

                <button type="submit" className="btn  btn-primary w-100 py-2">
                  {loading ? "Please wait..." : "Send Reset Link"}
                </button>
              </form>
              <p className="text-end mt-4 small">
                Remember your password? <Link to="/Login">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ForgotPassword;
