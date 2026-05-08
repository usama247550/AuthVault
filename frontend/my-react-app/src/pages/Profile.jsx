import "../style/Profile.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { clearSuccess, profile } from "../features/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/authSlice";

const Profile = () => {
  const { user, success } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(profile());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  useEffect(() => {
    if (success) {
      navigate("/login");
      dispatch(clearSuccess());
    }
  }, [success, dispatch, navigate]);
  return (
    <>
      <Navbar />
      <div className="profile-page">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-5 col-md-7">
              <div className="profile-card">
                {/* Header */}
                <div className="d-flex justify-content-between">
                  <h5>
                    🔐Auth
                    <span className="text-primary">Vault</span>
                  </h5>
                  <button
                    className="btn btn-outline-danger "
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>

                <div className="profile-info text-center">
                  <div className="profile-img-wrapper">
                    <img
                      src={user?.avatar?.url || "images/hero-images/auth.png"}
                      className="profile-img"
                      alt="profile"
                    />
                  </div>

                  <h5 className="mt-3">{user?.name}</h5>
                  <p className="text-muted mb-1">{user?.email}</p>
                  <small className="joined-date">
                    Joined on {String(user?.createdAt).substring(0, 10)}
                  </small>
                </div>

                {/* Actions */}
                <div className="profile-actions">
                  <Link
                    to={"/updateProfile"}
                    className="btn btn-primary w-100 mb-2"
                  >
                    Update Profile
                  </Link>
                  <Link
                    to={"/updatePassword"}
                    className="btn btn-outline-primary w-100"
                  >
                    Update Password
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
