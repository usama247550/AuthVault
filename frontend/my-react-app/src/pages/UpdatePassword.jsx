import { useEffect, useState } from "react";
import { clearSuccess, updatePassword } from "../features/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const UpdatePassword = () => {
  const { success, loading } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { oldPassword, newPassword, confirmPassword } = userInfo;
    const myForm = new FormData();
    myForm.set("oldPassword", oldPassword);
    myForm.set("newPassword", newPassword);
    myForm.set("confirmPassword", confirmPassword);
    dispatch(updatePassword(myForm));
  };

  useEffect(() => {
    if (success) {
      navigate("/login");
      dispatch(clearSuccess());
    }
  });

  return (
    <>
      <Navbar />
      <div className="container-fluid signup-wrapper">
        <div className="row g-0 d-flex justify-content-center">
          <div className="col-lg-8 d-flex align-items-center justify-content-center right-panel">
            <div className="form-box">
              <div className="d-flex  justify-content-between justify-content-lg-end align-items-center mb-4">
                <Link className="navbar-brand fw-bold d-lg-none " to="/">
                  Auth
                  <span className="text-primary">Vault</span>
                </Link>
              </div>
              <h2 className="fw-bold">Update your password</h2>
              <p className="text-muted mb-4">
                Update your password to protect your account and data.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="password"
                    name="oldPassword"
                    value={userInfo.oldPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter old password"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="password"
                    name="newPassword"
                    value={userInfo.newPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter new password"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="password"
                    name="confirmPassword"
                    value={userInfo.confirmPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter confirm password"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2">
                  {loading ? "Updating..." : "Update Password"}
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

export default UpdatePassword;
