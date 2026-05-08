import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logout());
  };
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          🔐Auth <span className="text-primary">Vault</span>
        </Link>

        {/* Right Side */}
        <div className="ms-auto d-flex align-items-center">
          {!isAuthenticated && (
            <>
              <Link to="/login" className="btn btn-outline-light me-2 px-4">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary px-4">
                Signup
              </Link>
            </>
          )}

          {/* LOGGED IN  */}
          {isAuthenticated && (
            <div className="dropdown position-relative">
              <div
                className="d-flex align-items-center profile-nav"
                onClick={() => setOpen(!open)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={user?.avatar?.url || "images/hero-images/auth.png"}
                  alt="profile"
                  className="nav-profile-img"
                />
                <span className="text-white ms-2">{user?.name}</span>
              </div>

              {open && (
                <ul className="dropdown-menu show dropdown-menu-end custom-dropdown">
                  <li>
                    <Link className="dropdown-item" to="/profile">
                      Profile
                    </Link>
                  </li>
                  {user?.role === "admin" && (
                    <li>
                      <Link className="dropdown-item" to="/adminDashboard">
                        Admin Dashboard
                      </Link>
                    </li>
                  )}
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="dropdown-item text-danger"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
