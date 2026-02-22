import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const isUsersActive = location.pathname.startsWith("/admin/users");

  return (
    <div className="sidebar">
      <h2 className="logo">Admin Panel</h2>

      <ul className="menu">
        <li>
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/users"
            className={`menu-link ${isUsersActive ? "active" : ""}`}
          >
            Users
          </NavLink>
        </li>

        <li className="logout" onClick={handleLogout}>
          Log out
        </li>
      </ul>
    </div>
  );
}
