import { Link, useNavigate } from "react-router-dom";
import "../style/login.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { clearSuccess, login } from "../features/authSlice";

const Login = () => {
  const { loading, success } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;
    const myForm = new FormData();
    myForm.set("email", email);
    myForm.set("password", password);
    dispatch(login(myForm));
  };
  useEffect(() => {
    if (success) {
      navigate("/");
      dispatch(clearSuccess());
    }
  }, [success, dispatch, navigate]);
  return (
    <>
      <Navbar />
      <div className="container-fluid signup-wrapper">
        <div className="row g-0 d-flex justify-content-center">
         
          {/* RIGHT SIDE */}
          <div className="col-lg-8 d-flex align-items-center justify-content-center right-panel">
            <div className="form-box">

              <div className="d-flex  justify-content-between justify-content-lg-end align-items-center mb-4">
                <Link className="navbar-brand fw-bold d-lg-none " to="/">
                  Auth
                  <span className="text-primary">Vault</span>
                </Link>
                <small>
                  Don’t have an account? <Link to="/register">Sign up</Link>
                </small>
              </div>
              <h2 className="fw-bold">Welcome back</h2>
              <p className="text-muted mb-4">
                Login to your account to continue
              </p>
              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your email address"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your a password"
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <input type="checkbox" /> <small>Remember me</small>
                  </div>
                  <Link to="/ForgotPassword" className="small">
                    Forgot password?
                  </Link>
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2">
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
