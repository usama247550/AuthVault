import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import "../style/register.css";
import { useEffect, useState } from "react";
import { clearSuccess, register } from "../features/authSlice";
const Register = () => {
  const { success, loading } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [avatar, setAvatar] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    if (e.target.name === "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatar(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, password, email } = formData;
    const myForm = new FormData();
    myForm.set("name", name);
    myForm.set("email", email);
    myForm.set("password", password);
    myForm.set("avatar", avatar);
    dispatch(register(myForm));
  };

  useEffect(() => {
    if (success) {
      navigate("/login");
      dispatch(clearSuccess());
    }
  }, [success, navigate, dispatch]);
  return (
    <>
      <Navbar />
      <div className="container-fluid signup-wrapper">
        <div className="row g-0 d-flex justify-content-center">
          {/* LEFT SIDE */}
          <div className="col-lg-4 left-panel d-none d-lg-flex ">
            <div className="overlay-content ">
              <img src="images/hero-images/auth.png" className="shield-img" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-8 d-flex align-items-center justify-content-start right-panel">
            <div className="form-box">
              <div className="d-flex  justify-content-between justify-content-lg-end align-items-center mb-4">
                <small>
                  Already have an account? <Link to="/login">Login</Link>
                </small>
              </div>
              <h2 className="fw-bold">Create your account</h2>
              <p className="text-muted mb-4">
                Start securing your applications with AuthVault
              </p>
              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your full name"
                  />
                </div>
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
                    placeholder="Create a strong password"
                  />
                </div>
                <div className="mb-4">
                  <div className="upload-box">
                    <input
                      type="file"
                      name="avatar"
                      onChange={handleChange}
                      className="form-control upload-input"
                      accept="image/*"
                    />
                    <div className="upload-ui">
                      <span>📤 Click to upload or drag &amp; drop</span>
                      <small>PNG, JPG or GIF (max. 2MB)</small>
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2">
                  {loading ? "Creating account..." : "Create Account"}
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

export default Register;
