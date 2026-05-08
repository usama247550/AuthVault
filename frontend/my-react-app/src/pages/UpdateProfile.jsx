import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import "../style/register.css";
import { useEffect, useState } from "react";
import { clearSuccess, profile, updateProfile } from "../features/userSlice";

const UpdateProfile = () => {
  const { user, loading, success } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatar(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const myForm = new FormData();
    myForm.set("name", name);
    myForm.set("email", email);
    myForm.set("avatar", avatar);
    dispatch(updateProfile(myForm));
  };

  useEffect(() => {
    if (success) {
      navigate("/profile");
      dispatch(clearSuccess());
    }
  });

  useEffect(() => {
    dispatch(profile());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setName(user?.name || "");
      setEmail(user.email || "");
    }
  }, [user]);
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
              <h2 className="fw-bold">Update your profile</h2>
              <p className="text-muted mb-4">
                Update your profile information to keep your account up to date.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-control"
                    placeholder="Enter your full name"
                  />
                </div>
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
                  {loading ? "Updating..." : "Update Profile"}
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

export default UpdateProfile;
