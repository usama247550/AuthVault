import { Link, useNavigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { clearSuccess, resetPassword } from "../features/authSlice";
import { useDispatch, useSelector } from "react-redux";

const ResetPassword = () => {
  const { success, loading } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const { token } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const { newPassword, confirmPassword } = formData;
    const myForm = new FormData();
    myForm.set("newPassword", newPassword);
    myForm.set("confirmPassword", confirmPassword);
    dispatch(resetPassword({ myForm, token }));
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
          <div className="col-lg-8 d-flex align-items-center justify-content-center right-panel">
            <div className="form-box">
              <div className="d-flex  justify-content-between justify-content-lg-end align-items-center mb-4">
                <Link className="navbar-brand fw-bold d-lg-none " to="/">
                  🔐 Auth
                  <span className="text-primary">Vault</span>
                </Link>
                <small>
                  Back to Login <Link to="/Login">Login </Link>
                </small>
              </div>
              <h2 className="fw-bold">Reset your password</h2>
              <p className="text-muted mb-4">
                Enter a new password for your account
              </p>
              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter new password"
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Confirm new password"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2">
                  {loading ? "Processing..." : "Reset Password"}
                </button>
              </form>
              <p className="text-end mt-3 small">
                Go back to <Link to="/login">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ResetPassword;
