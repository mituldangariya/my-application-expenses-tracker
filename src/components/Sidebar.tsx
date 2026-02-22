import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MdDashboard } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import { IoAddCircle } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { HiDocumentReport } from "react-icons/hi";
import "./Sidebar.css";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="sidebar">
      <h2 className="logo">MyWallet</h2>

      <ul className="menu">

        {/* Dashboard */}
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <MdDashboard className="icon" />
            <span>Dashboard</span>
          </NavLink>
        </li>

        {/* Transactions */}
        <li>
          <NavLink
            to="/transactions"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FaHistory className="icon" />
            <span>Transactions History</span>
          </NavLink>
        </li>

        {/* New Transaction */}
        <li>
          <NavLink
            to="/newTransaction"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <IoAddCircle className="icon" />
            <span>New Transaction</span>
          </NavLink>
        </li>

        {/* Reports (NEW) */}
        {/* <li>
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <HiDocumentReport className="icon" />
            <span>Reports</span>
          </NavLink>
        </li> */}

        {/* Logout */}
        <li className="logout" onClick={handleLogout}>
          <FiLogOut className="icon" />
          <span>Log out</span>
        </li>
      </ul>
    </div>
  );
}
