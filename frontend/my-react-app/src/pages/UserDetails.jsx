import "../style/Profile.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getSingleUser } from "../features/adminSlice";

const UserDetails = () => {
  const { user } = useSelector((state) => state.admin);

  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getSingleUser(id));
  }, [dispatch, id]);

  return (
    <>
      <Navbar />
      <div className="profile-page">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-5 col-md-7">
              <div className="profile-card">
                <div className="d-flex justify-content-between">
                  <h5>
                    🔐Auth
                    <span className="text-primary">Vault</span>
                  </h5>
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
                  <p className="text-muted mb-1">Role :{user?.role}</p>
                  <small className="joined-date">
                    Joined on {String(user?.createdAt).substring(0, 10)}
                  </small>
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

export default UserDetails;
