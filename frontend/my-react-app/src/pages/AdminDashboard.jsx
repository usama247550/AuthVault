import "../style/admin.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearSuccess,
  deleteUser,
  getAllUsers,
  updateUserRole,
} from "../features/adminSlice";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const { users, success } = useSelector((state) => state.admin);
  const { user: loggedInUser } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const updateRoleHandler = (userId, selectedRole) => {
    dispatch(
      updateUserRole({
        id: userId,
        role: selectedRole,
      }),
    );
  };

  useEffect(() => {
    if (success) {
      dispatch(getAllUsers());
      dispatch(clearSuccess());
    }
  }, [success, dispatch]);

  const handleDeleteUser = (id) => {
    dispatch(deleteUser(id));
  };

  useEffect(() => {
    if (success) {
      dispatch(getAllUsers());
      dispatch(clearSuccess());
    }
  }, [success, dispatch]);

  return (
    <>
      <Navbar />
      <div className="admin-page">
        <div className="container py-5">
          <div className="admin-header">
            <h4>Admin Dashboard</h4>
          </div>

          <div className="search-box mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search users..."
            />
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr className="text-center">
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Update Role</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id} className="text-center">
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>

                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={user.role}
                        onChange={(e) =>
                          updateRoleHandler(user._id, e.target.value)
                        }
                        disabled={loggedInUser?._id === user._id}
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>

                    <td>
                      <Link
                        to={`/userDetails/${user._id}`}
                        className="btn btn-primary btn-sm"
                      >
                        Details
                      </Link>
                      <button
                        className="btn btn-danger btn-sm ms-2"
                        onClick={() => handleDeleteUser(user._id)}
                        disabled={loggedInUser?._id === user._id}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination-box mt-4">
            <button className="btn btn-outline-primary btn-sm me-2">
              Prev
            </button>
            <button className="btn btn-primary btn-sm me-2">1</button>
            <button className="btn btn-outline-primary btn-sm me-2">2</button>
            <button className="btn btn-outline-primary btn-sm">Next</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;
